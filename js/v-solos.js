/* v-solos.js · solos de estudio con tablatura, acompañamiento y práctica por compás */
(function (G) {
  'use strict';
  const T = G.T, S = G.S, A = G.A, U = G.U, C = G.C, esc = S.esc;
  const sel = { bar: 0, bpm: 0, back: true, loop: true, id: null };
  const TECH = [['h', 'martillo: sube a la nota siguiente con otro dedo, sin volver a pulsar'], ['p', 'jalón: baja a la nota siguiente tirando la cuerda'], ['/', 'deslizar: se desliza el dedo de una nota a otra'], ['b', 'bend: empuja la cuerda hacia arriba hasta subir de altura'], ['v', 'vibrato: mueve la cuerda a ambos lados para que la nota “cante”']];
  const LV = ['', 'Principiante', 'Intermedio', 'Avanzado'];

  G.Solos = function (body, id) {
    body._off = () => A.stop();
    const so = G.SOLOS.find(x => x.id === id);
    if (so) detail(body, so); else list(body);
  };

  function list(body) {
    const ing = [
      ['Hotel California (Eagles)', 'Si menor con la progresión Bm – F#7 – A – E – G – D – Em – F#7; dos guitarras armonizando en terceras, notas largas con vibrato y bends.', 'terceras'],
      ['Solos de blues (estilo B. B. King)', 'Pentatónica y blues sobre los 12 compases, con bends, vibrato y frases cortas de pregunta y respuesta.', 'blues-la'],
      ['Baladas rock de solo expresivo', 'Pocas notas, largas, con bends y vibrato; el sonido importa más que la velocidad.', 'balada']
    ];
    body.innerHTML = `<p class="nt" style="margin:0 0 12px">Solos de estudio <b>originales</b>, con tablatura, acompañamiento y práctica compás por compás. Aplican lo que ya sabes de escalas, intervalos y posiciones.</p>
      <div class="plist">${G.SOLOS.map(x => { const P = G.parseSolo(x); return `<button class="solo-card" data-solo="${x.id}"><span class="ti" style="display:grid;place-items:center;width:44px;height:44px;border-radius:13px;background:var(--grad);color:#fff;flex:none">${S.icon('solo')}</span><span><b style="font:800 1rem var(--disp)">${esc(x.n)}</b><br><span class="nt" style="margin:0">${LV[x.lv]} · ${esc(U.keyName(x.key, x.mode))} · ${x.chords.length} compases · ${x.bpm} BPM</span></span></button>`; }).join('')}</div>
      <div class="card" style="margin-top:16px"><h3>${S.icon('star')} Solos famosos: qué estudiar en ellos</h3>
        <p style="font-size:.92rem">Para aprender un solo famoso lo importante es entender <b>qué lo hace sonar así</b>: la escala, la progresión y la técnica. Aquí tienes los ingredientes y el solo de estudio que los entrena:</p>
        <div class="explain">${ing.map(x => `<div class="ex"><b style="text-transform:none;letter-spacing:0;color:var(--ink);font-size:.95rem">${esc(x[0])}</b>${esc(x[1])}<br><button class="btn sm" style="margin-top:8px" data-solo="${x[2]}">${S.icon('play')}Practicar la técnica</button></div>`).join('')}</div>
        <p class="nt" style="margin-top:12px">No incluyo la transcripción nota por nota de solos con derechos de autor. Para tocarlos exactos usa la tablatura o partitura oficial, y con lo que aprendes aquí (escalas, posiciones, bends, armonías en terceras) te será mucho más fácil.</p></div>
      ${C.tip('Aprender un solo: 1) escúchalo entero, 2) tócalo compás por compás muy lento, 3) sube el tempo de 4 en 4 BPM, 4) tócalo con la base de acordes.')}`;
    body._click = e => { const b = e.target.closest('[data-solo]'); if (b) U.go('/mastil/solos/' + b.dataset.solo); };
  }

  function detail(body, so) {
    if (sel.id !== so.id) { sel.id = so.id; sel.bar = 0; sel.bpm = so.bpm; }
    const P = G.parseSolo(so), cs = so.chords.map(tk => T.chordOf(tk, so.key, so.mode)), nbar = cs.length;
    const used = {}; P.cols.forEach(c => c.n.forEach(x => { used[x.s + ',' + x.f] = x; }));
    const maxF = Math.max(12, ...Object.values(used).map(x => x.f + 1));
    const dots = Object.values(used).map(x => { const pc = T.pcAt(x.s, x.f); return { s: x.s, f: x.f, cls: pc === T.mod(so.key) ? 'r' : '', label: T.noteName(pc, so.mode === 'm' ? 'minor' : 'major') }; });
    const tabHtml = S.tab(P.cols.map(c => ({ n: c.n, bar: c.bar })), { label: 'Tablatura del solo' });
    body.innerHTML = `<button class="crumb" data-go="/mastil/solos">${S.icon('prev')}Solos</button>
      <div class="pagehead"><h1 style="font-size:1.5rem">${esc(so.n)}</h1><div class="row" style="margin-top:6px"><span class="badge">${LV[so.lv]}</span><span class="badge t">${esc(U.keyName(so.key, so.mode))}</span><span class="badge s">${esc(T.SCALES[so.scale].n)}</span></div></div>
      <div class="card"><p style="margin:0 0 10px">${esc(so.d)}</p>
        <div class="explain">${so.learn.map(x => `<div class="ex">${esc(x)}</div>`).join('')}</div></div>
      <div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${S.icon('tab')} Tablatura</h3><span class="nt" style="margin:0">${nbar} compases · 4 tiempos</span></div>
        <p class="nt" style="margin:4px 0 8px">Cada línea es una cuerda (arriba la más aguda). El número es el traste; la duración la marca el pulso.</p>
        <div class="neckwrap" id="tabw" style="padding:6px">${tabHtml}</div>
        <div class="legend" style="margin-top:8px">${TECH.filter(t => P.cols.some(c => c.n.some(x => x.t === t[0]))).map(t => `<span><b class="mono">${t[0]}</b> ${esc(t[1])}</span>`).join('')}</div>
        <div class="neckwrap" id="nk" style="margin-top:12px">${S.neck(dots, { from: 0, to: maxF, names: true, label: 'Notas del solo en el mástil' })}</div>
        <p class="nt">En el mástil se ven todas las notas del solo; el borde celeste marca la que suena.</p></div>
      <div class="card"><h3>${S.icon('play')} Practícalo</h3>
        <div class="fld" style="margin-top:0"><label>Qué tocar</label><div class="pos"><button data-act="bar" data-v="0" aria-pressed="${sel.bar === 0}">Todo</button>${cs.map((c, i) => `<button data-act="bar" data-v="${i + 1}" aria-pressed="${sel.bar === i + 1}">Comp. ${i + 1}</button>`).join('')}</div>
          <p class="nt">${sel.bar ? 'Repite solo el compás ' + sel.bar + ' (acorde ' + esc(cs[sel.bar - 1].name) + '). Ideal para aprenderlo despacio.' : 'Toda la pieza. Usa «Comp.» para estudiar un compás a la vez.'}</p></div>
        <div class="row" style="gap:10px"><button class="btn p" data-act="play">${S.icon(A.running ? 'stop' : 'play')}<span>${A.running ? 'Detener' : 'Reproducir'}</span></button>
          <div class="tempo"><button class="ib" data-act="tm" aria-label="Más lento">${S.icon('minus')}</button><b id="bpm">${sel.bpm}</b><button class="ib" data-act="tp" aria-label="Más rápido">${S.icon('plus')}</button><span class="nt" style="margin:0">BPM</span></div>
          <button class="btn sm" data-act="back" aria-pressed="${sel.back}">${S.icon('chord')}Acompañamiento</button>
          <button class="btn sm" data-act="loop" aria-pressed="${sel.loop}">${S.icon('repeat')}Repetir</button></div>
        <div class="pbar" id="pb" style="margin-bottom:0">${cs.map((c, i) => `<span class="pc" data-b="${i}" style="min-width:56px"><div class="n" style="font-size:1rem">${esc(c.name)}</div><div class="g">${esc(c.roman)}</div></span>`).join('')}</div></div>`;

    let rt = 0;
    const stop = () => { clearTimeout(rt); A.stop(); };
    const slotOf = beat => Math.round(beat / 0.25);
    const play = () => {
      if (A.running) { stop(); return; }
      const b0 = sel.bar ? (sel.bar - 1) * 4 : 0, b1 = sel.bar ? b0 + 4 : P.beats, spb = 60 / sel.bpm;
      const colAt = {}; P.cols.forEach((c, i) => { colAt[slotOf(c.beat)] = i; });
      const steps = [];
      let softNext = false;
      for (let k = slotOf(b0); k < slotOf(b1); k++) {
        const beat = k * 0.25, barI = Math.floor(beat / 4), inBar = beat - barI * 4, ci = colAt[k];
        steps.push({ beats: 0.25,
          play: t => {
            const ch = cs[barI], v = ch && (T.voicings(ch.root, ch.q).find(x => x.frets.filter(f => f >= 0).length >= 5) || T.voicings(ch.root, ch.q)[0]);
            if (sel.back && v) {
              if (inBar === 0) { const low = T.voiceMidi(v.frets); A.note(low[0], t, 1.6, 0.34); }
              if (inBar === 1 || inBar === 3) A.chord(v.frets, t, inBar === 1 ? 'down' : 'up', 0.17);
              if (inBar === 2) { const low = T.voiceMidi(v.frets); A.note(low[Math.min(1, low.length - 1)], t, 1.2, 0.28); }
            }
            if (ci != null) {
              const c = P.cols[ci];
              c.n.forEach(x => {
                const m = T.OPEN[x.s] + x.f, dur = c.d * spb + 0.12, vel = softNext ? 0.3 : 0.62;
                if (x.t === 'b') { A.note(m - 2, t, 0.1, 0.4); A.note(m, t + 0.09, dur, vel); }
                else if (x.t === '/') { A.note(m - 2, t, 0.08, 0.35); A.note(m, t + 0.07, dur, vel); }
                else A.note(m, t, dur, vel);
              });
              softNext = c.n.some(x => x.t === 'h' || x.t === 'p');
            }
          },
          ui: () => {
            U.$$('.pc[data-b]', body).forEach(n => n.classList.toggle('act', +n.dataset.b === barI));
            if (ci == null) return;
            U.$$('.c.on', body).forEach(n => n.classList.remove('on')); U.$$(`.c[data-i="${ci}"]`, body).forEach(n => n.classList.add('on'));
            U.$$('.nd.act', body).forEach(n => n.classList.remove('act'));
            P.cols[ci].n.forEach(x => { const d = body.querySelector(`.nd[data-s="${x.s}"][data-f="${x.f}"]`); d && d.classList.add('act'); });
            const w = U.$('#tabw', body), cell = U.$(`.c[data-i="${ci}"]`, body);
            if (w && cell) { const r = cell.getBoundingClientRect(), wr = w.getBoundingClientRect(); if (r.left < wr.left + 20 || r.right > wr.right - 40) w.scrollLeft += r.left - wr.left - wr.width / 3; }
          } });
      }
      A.run(steps, sel.bpm, { loop: sel.loop, onStop: () => { if (!body.isConnected) return; U.$$('.c.on,.nd.act,.pc.act', body).forEach(n => n.classList.remove('on', 'act')); const b = U.$('[data-act="play"]', body); if (b) b.innerHTML = S.icon('play') + '<span>Reproducir</span>'; } });
      const b = U.$('[data-act="play"]', body); if (b) b.innerHTML = S.icon('stop') + '<span>Detener</span>';
    };
    body._click = e => {
      const g = e.target.closest('[data-go]'); if (g) { stop(); U.go(g.dataset.go); return; }
      const a = e.target.closest('[data-act]'); if (!a) return;
      const k = a.dataset.act;
      if (k === 'play') play();
      if (k === 'bar') { stop(); sel.bar = +a.dataset.v; detail(body, so); }
      if (k === 'loop') { sel.loop = !sel.loop; a.setAttribute('aria-pressed', sel.loop); }
      if (k === 'back') { sel.back = !sel.back; a.setAttribute('aria-pressed', sel.back); if (A.running) { clearTimeout(rt); rt = setTimeout(() => { A.stop(); play(); }, 300); } }
      if (k === 'tm' || k === 'tp') { sel.bpm = Math.max(36, Math.min(160, sel.bpm + (k === 'tp' ? 4 : -4))); U.$('#bpm', body).textContent = sel.bpm; if (A.running) { clearTimeout(rt); rt = setTimeout(() => { A.stop(); play(); }, 350); } }
    };
  }
})(self.G = self.G || {});
