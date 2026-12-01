/* audio.js · guitarra sintetizada en el navegador (modelo de cuerda pulsada Karplus-Strong + caja de resonancia),
   rasgueo, golpes apagados, secuencias y metrónomo. No usa archivos de audio. */
(function (G) {
  'use strict';
  const A = G.A = { ctx: null, vol: 0.8, on: true, timbre: 'nylon' };
  let master = null, bodyIn = null, bus = null, cbus = null, noise = null;
  const cache = {};
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  /* timbres: brillo de la cuerda al pulsar, duración y golpe del dedo */
  const TIMBRES = {
    nylon: { bright: 0.55, t60: 2.6, loss: 0.5, pluck: 0.18, thud: 0.55 },
    acero: { bright: 1.0, t60: 3.6, loss: 0.4, pluck: 0.13, thud: 0.25 }
  };
  const tim = () => TIMBRES[A.timbre] || TIMBRES.nylon;
  A.setTimbre = t => { if (TIMBRES[t]) A.timbre = t; };
  A.timbres = [{ v: 'nylon', t: 'Nylon (clásica)' }, { v: 'acero', t: 'Acero (acústica)' }];

  A.init = () => {
    if (A.ctx) { if (A.ctx.state === 'suspended') A.ctx.resume(); return A.ctx; }
    const C = self.AudioContext || self.webkitAudioContext;
    if (!C) return null;
    const c = A.ctx = new C();
    master = c.createGain(); master.gain.value = A.vol;
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3.5; comp.attack.value = 0.004; comp.release.value = 0.2;
    master.connect(comp); comp.connect(c.destination);
    /* caja de resonancia: picos de EQ + una reverberación corta de sala */
    bodyIn = c.createGain();
    const mk = (f, g, q) => { const b = c.createBiquadFilter(); b.type = 'peaking'; b.frequency.value = f; b.gain.value = g; b.Q.value = q || 1.1; return b; };
    const hi = c.createBiquadFilter(); hi.type = 'highshelf'; hi.frequency.value = 5200; hi.gain.value = -3;
    let node = bodyIn;
    [mk(105, 3), mk(210, 2), mk(2600, 1.5, 0.9)].forEach(b => { node.connect(b); node = b; });
    node.connect(hi); hi.connect(master);
    const conv = c.createConvolver(), len = Math.floor(c.sampleRate * 0.9), ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < len; i++) { lp += (Math.random() * 2 - 1 - lp) * 0.35; d[i] = lp * Math.pow(1 - i / len, 3.2); } }
    conv.buffer = ir; const wet = c.createGain(); wet.gain.value = 0.16;
    hi.connect(conv); conv.connect(wet); wet.connect(master);
    noise = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const nd = noise.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    return c;
  };
  A.setVolume = v => { A.vol = v; if (master) master.gain.value = v; };

  /* ---------- una cuerda: se calcula una sola vez por nota y timbre ---------- */
  function render(midi) {
    const key = A.timbre + midi; if (cache[key]) return cache[key];
    const c = A.ctx, SR = c.sampleRate, P = tim(), f = hz(midi);
    const N = Math.max(2, Math.round(SR / f - 0.5)), dur = Math.min(5, P.t60 * (midi < 52 ? 1.25 : midi < 64 ? 1.0 : 0.8));
    const len = Math.floor(SR * dur), out = new Float32Array(len), buf = new Float32Array(N);
    /* excitación: ruido suavizado (el nylon más suave) con un "peine" que imita el punto de pulsación */
    let prev = 0;
    for (let i = 0; i < N; i++) { const r = Math.random() * 2 - 1; prev = prev + (r - prev) * P.bright; buf[i] = prev; }
    const pp = Math.max(1, Math.round(N * P.pluck)); for (let i = N - 1; i >= pp; i--) buf[i] -= buf[i - pp] * 0.85;
    let mean = 0, pk = 0; for (let i = 0; i < N; i++) mean += buf[i]; mean /= N;
    for (let i = 0; i < N; i++) { buf[i] -= mean; pk = Math.max(pk, Math.abs(buf[i])); }
    for (let i = 0; i < N; i++) buf[i] /= pk || 1;
    /* pérdidas: cada nota cae 60 dB en ~t60 segundos (las agudas, más rápido) */
    const g = Math.pow(0.001, 1 / (P.t60 * (midi > 64 ? 0.8 : 1) * f)), k = 0.25 + 0.5 * P.loss;
    let idx = 0;
    for (let i = 0; i < len; i++) {
      const cur = buf[idx], nxt = buf[(idx + 1) % N];
      out[i] = cur;
      buf[idx] = g * ((1 - k) * cur + k * nxt);
      idx = (idx + 1) % N;
    }
    /* golpe del dedo o la uña en el ataque */
    const th = Math.floor(SR * 0.012);
    for (let i = 0; i < th; i++) out[i] += (Math.random() * 2 - 1) * P.thud * 0.35 * (1 - i / th) * (1 - i / th);
    const b = c.createBuffer(1, len, SR); b.getChannelData(0).set(out);
    return (cache[key] = { b, pitch: SR / (N + 0.5) });
  }

  /* una nota pulsada */
  A.note = (midi, when, dur, vel, pan) => {
    if (!A.on || !A.init()) return;
    const c = A.ctx, t = Math.max(c.currentTime, when || 0) + 0.004, r = render(midi);
    vel = (vel || 0.5) * (0.93 + Math.random() * 0.14);
    dur = dur || r.b.duration;
    const s = c.createBufferSource(); s.buffer = r.b; s.playbackRate.value = hz(midi) / r.pitch;
    const g = c.createGain(), end = t + Math.min(dur, r.b.duration);
    g.gain.setValueAtTime(vel * 0.95, t);
    if (dur < r.b.duration) { g.gain.setValueAtTime(vel * 0.95, end - 0.05); g.gain.exponentialRampToValueAtTime(0.0008, end + 0.2); }
    const dest = bus || bodyIn;
    if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan == null ? Math.max(-0.5, Math.min(0.5, (midi - 62) / 40)) : pan; s.connect(g); g.connect(p); p.connect(dest); }
    else { s.connect(g); g.connect(dest); }
    s.start(t); s.stop(end + 0.3);
  };
  /* rasgueo: notas de grave a agudo (abajo) o al revés (arriba) */
  A.strum = (midis, when, dir, gap, vel) => {
    if (!midis.length) return;
    const up = dir === 'up', list = up ? midis.slice().reverse() : midis, t0 = Math.max(A.ctx ? A.ctx.currentTime : 0, when || 0);
    gap = gap == null ? (up ? 0.017 : 0.026) : gap;
    list.forEach((m, i) => A.note(m, t0 + i * gap + Math.random() * 0.003, null, (vel || (up ? 0.34 : 0.44)) * (up ? 1 - i * 0.02 : 1 + i * 0.015)));
  };
  A.chord = (frets, when, dir, vel) => {
    const m = G.T.voiceMidi(frets);
    A.strum(dir === 'up' ? m.slice(-4) : m, when, dir, null, vel);
  };
  /* golpe apagado (chasquido): la mano tapa las cuerdas; suena casi todo ruido y un "tac" */
  A.mute = (frets, when, vel) => {
    if (!A.on || !A.init()) return;
    const c = A.ctx, t = Math.max(c.currentTime, when || 0) + 0.004;
    const s = c.createBufferSource(); s.buffer = noise; s.loop = true;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1700; bp.Q.value = 0.9;
    const g = c.createGain(); vel = vel || 0.5;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vel * 0.35, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.07);
    s.connect(bp); bp.connect(g); g.connect(bus || bodyIn); s.start(t, Math.random() * 0.5); s.stop(t + 0.09);
    G.T.voiceMidi(frets).slice(0, 5).forEach((m, i) => A.note(m, t + i * 0.008, 0.07, vel * 0.5));
  };
  A.click = (when, accent) => {
    if (!A.init()) return;
    const c = A.ctx, t = Math.max(c.currentTime, when || 0);
    const o = c.createOscillator(), g = c.createGain();
    o.frequency.value = accent ? 1500 : 1000; o.type = 'square';
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(accent ? 0.16 : 0.09, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    o.connect(g); g.connect(cbus || master); o.start(t); o.stop(t + 0.06);
  };

  /* ---------- secuencias: cada paso = {beats, play(when), ui()} ---------- */
  let handles = [];
  /* lo programado de una secuencia pasa por canales propios: al detener se silencian y se cortan de inmediato */
  const kill = () => {
    const cs = [bus, cbus]; bus = cbus = null;
    cs.forEach(b => {
      if (!b) return;
      try { const t = A.ctx.currentTime; b.gain.cancelScheduledValues(t); b.gain.setValueAtTime(b.gain.value, t); b.gain.linearRampToValueAtTime(0, t + 0.05); } catch (e) {}
      setTimeout(() => { try { b.disconnect(); } catch (e) {} }, 150);
    });
  };
  A.stop = () => { handles.forEach(clearTimeout); handles = []; A.running = false; kill(); if (A.onStop) { const f = A.onStop; A.onStop = null; f(); } };
  A.run = (steps, bpm, opt) => {
    opt = opt || {};
    A.stop();
    if (!A.init()) return false;
    A.running = true; A.onStop = opt.onStop || null;
    bus = A.ctx.createGain(); bus.connect(bodyIn); cbus = A.ctx.createGain(); cbus.connect(master);
    const spb = 60 / bpm, total = steps.reduce((s, x) => s + x.beats, 0);
    const start = A.ctx.currentTime + 0.12;
    const lap = (base, n) => {
      let t = 0;
      steps.forEach((st, i) => {
        const at = base + t * spb;
        if (opt.metro) for (let b = 0; b < st.beats - 1e-6; b += 1) A.click(at + b * spb, (Math.round(t) + b) % (opt.bar || 4) === 0);
        if (st.play) st.play(at);
        handles.push(setTimeout(() => { if (A.running && st.ui) st.ui(i, n); }, Math.max(0, (at - A.ctx.currentTime) * 1000)));
        t += st.beats;
      });
      if (opt.loop) {
        const wait = Math.max(0, (base + total * spb - A.ctx.currentTime - 0.25) * 1000);
        handles.push(setTimeout(() => { if (A.running) lap(base + total * spb, n + 1); }, wait));
      } else {
        handles.push(setTimeout(() => { if (A.running) A.stop(); }, Math.max(0, (base + total * spb - A.ctx.currentTime) * 1000 + 350)));
      }
    };
    lap(start, 0);
    return true;
  };
  /* metrónomo solo */
  A.metro = (bpm, bar, onBeat) => {
    const steps = []; for (let i = 0; i < bar; i++) steps.push({ beats: 1, play: t => A.click(t, i === 0), ui: () => onBeat && onBeat(i) });
    return A.run(steps, bpm, { loop: true, bar });
  };
  /* afinación de referencia: una cuerda al aire con sostenido largo */
  A.tone = midi => { A.note(midi, 0, 4.5, 0.55); };
})(self.G = self.G || {});
