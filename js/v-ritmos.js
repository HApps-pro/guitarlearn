/* v-ritmos.js · tabla de ritmos y rasgueos, con editor para crear los tuyos */
(function (G) {
  'use strict';
  const T = G.T, S = G.S, A = G.A, U = G.U, C = G.C, esc = S.esc;
  const SYM = {
    D: ['↓', 'dn'], d: ['↓', 'dn soft'], U: ['↑', 'up'], u: ['↑', 'up soft'], X: ['✕', 'mt'], M: ['↓', 'pm'],
    p: ['p', 'bs'], f: ['f', 'bs'], i: ['i', 'fg'], m: ['m', 'fg'], a: ['a', 'fg'], '-': ['·', 'rst']
  };
  const NAMES = { D: 'abajo', d: 'abajo suave', U: 'arriba', u: 'arriba suave', X: 'chasquido (apagado)', M: 'palm mute', p: 'bajo (raíz)', f: 'bajo (quinta)', i: 'dedo i · 3ª cuerda', m: 'dedo m · 2ª cuerda', a: 'dedo a · 1ª cuerda', '-': 'silencio' };
  const PRESETS = {
    M: [['I – V – vi – IV', ['I', 'V', 'vi', 'IV']], ['I – IV – V – I', ['I', 'IV', 'V', 'I']], ['I – vi – IV – V', ['I', 'vi', 'IV', 'V']], ['I – IV', ['I', 'IV']]],
    m: [['i – iv – V7 – i', ['i', 'iv', 'V7', 'i']], ['i – VII – VI – V7', ['i', 'VII', 'VI', 'V7']], ['i – VI – III – VII', ['i', 'VI', 'III', 'VII']], ['i – V7', ['i', 'V7']]]
  };
  const ORDER = ['-', 'D', 'U', 'X', 'd', 'u', 'M', 'p', 'f', 'i', 'm', 'a'];
  const st = { id: null, ver: 0, key: null, pre: 0, bpm: 0, loop: true, metro: false, lastKey: null };
  const ed = { n: 'Mi ritmo', slots: 8, sb: 0.5, meter: '4/4', pat: 'D - D U - U D U'.split(' '), mode: 'M', key: 0, pre: 0, bpm: 80 };

  U.view('ritmos', 'Ritmos', (el, p) => {
    if (p[0] === 'crear') { editor(el); return () => A.stop(); }
    const r = G.RITMOS.find(x => x.id === p[0]);
    if (r) { detail(el, r); return () => A.stop(); }
    list(el);
  });

  /* ---------- lista ---------- */
  function list(el) {
    const groups = [...new Set(G.RITMOS.map(x => x.g))];
    el.innerHTML = C.head('Ritmos', 'Rasgueos y patrones de ritmo con sus variaciones, para tocar y escuchar') +
      U.seg('tab', [{ v: 'lista', t: 'Ritmos', i: 'hand' }, { v: 'crear', t: 'Crear el mío', i: 'edit' }], 'lista') +
      `<div class="tip" style="margin-top:14px">${S.icon('info')}<p>Cada ritmo muestra su compás y varias versiones. <b>Compás confirmado</b> significa que el compás está respaldado por estudios sobre el género; <b>Patrón didáctico</b> es una guía de estudio: cada región y cada acompañante tiene sus propias variaciones. Si el tuyo es distinto, créalo en «Crear el mío».</p></div>` +
      groups.map(g => `<h3 style="margin:18px 0 8px">${esc(g)}</h3><div class="plist">${G.RITMOS.filter(x => x.g === g).map(x => `
        <button class="pitem" data-go="${x.id}"><div class="ph"><b>${esc(x.n)}</b><span class="badge">${x.meter}</span><span class="badge ${x.fid === 'compas' ? 't' : 's'}">${x.fid === 'compas' ? 'Compás confirmado' : 'Patrón didáctico'}</span><span class="badge t">${x.vers.length} ${x.vers.length === 1 ? 'versión' : 'versiones'}</span></div>
        <div class="pg">${esc(x.vers[0].pat.split(' ').map(t => (SYM[t] || ['?'])[0]).join(' '))}</div></button>`).join('')}</div>`).join('') +
      (U.st.myr.length ? `<h3 style="margin:18px 0 8px">Mis ritmos</h3><div class="plist">${U.st.myr.map((x, i) => `<button class="pitem" data-my="${i}"><div class="ph"><b>${esc(x.n)}</b><span class="badge">${esc(x.meter)}</span></div><div class="pg">${esc(x.pat.map(t => (SYM[t] || ['?'])[0]).join(' '))}</div></button>`).join('')}</div>` : '');
    el.addEventListener('click', e => {
      const sb = e.target.closest('[data-seg="tab"] button'); if (sb) { U.go(sb.dataset.v === 'crear' ? '/ritmos/crear' : '/ritmos'); return; }
      const b = e.target.closest('[data-go]'); if (b) { st.id = null; U.go('/ritmos/' + b.dataset.go); }
      const m = e.target.closest('[data-my]'); if (m) { const x = U.st.myr[+m.dataset.my]; Object.assign(ed, JSON.parse(JSON.stringify(x))); U.go('/ritmos/crear'); }
    });
  }

  /* ---------- cuadrícula del patrón ---------- */
  const gridHtml = (pat, labs, cls) => `<div class="rg ${cls || ''}" style="--n:${pat.length}">${pat.map((t, k) => {
    const sy = SYM[t] || SYM['-'], lb = labs[k] || '';
    return `<div class="rc" data-k="${k}"><span class="rl ${/^\d/.test(lb) ? 'beat' : ''}">${esc(lb)}</span><span class="rs ${sy[1]}" ${cls === 'edit' ? `data-act="cell" data-i="${k}"` : ''} title="${esc(NAMES[t] || '')}">${sy[0]}</span></div>`;
  }).join('')}</div>`;

  /* ---------- reproducción ---------- */
  function bassOf(v, c) {
    const lows = [], fifth = T.mod(c.root + 7);
    v.frets.forEach((f, s) => { if (f >= 0) lows.push({ s, pc: T.pcAt(s, f), m: T.OPEN[s] + f }); });
    const root = lows.find(x => x.pc === T.mod(c.root)) || lows[0], fi = lows.slice(0, 4).find(x => x.pc === fifth && x !== root) || lows.find(x => x !== root) || root;
    return { root: root.m, fifth: fi.m };
  }
  function hit(tok, v, c, t) {
    const fr = v.frets;
    switch (tok) {
      case 'D': A.chord(fr, t, 'down', 0.5); break;
      case 'd': A.chord(fr, t, 'down', 0.3); break;
      case 'U': A.chord(fr, t, 'up', 0.4); break;
      case 'u': A.chord(fr, t, 'up', 0.25); break;
      case 'X': A.mute(fr, t, 0.55); break;
      case 'M': T.voiceMidi(fr).forEach((m, i) => A.note(m, t + i * 0.012, 0.13, 0.4)); break;
      case 'p': A.note(bassOf(v, c).root, t, 1.4, 0.62); break;
      case 'f': A.note(bassOf(v, c).fifth, t, 1.2, 0.55); break;
      case 'i': case 'm': case 'a': {
        let s = { i: 3, m: 4, a: 5 }[tok]; while (s < 6 && fr[s] < 0) s++;
        if (s < 6) A.note(T.OPEN[s] + fr[s], t, 1.3, 0.46); break;
      }
    }
  }
  const voice = c => { const V = T.voicings(c.root, c.q), full = V.filter(x => x.frets.filter(f => f >= 0).length >= 5); return (full[0] || V[0]); };
  function startPlay(box, o) {
    /* o: {pat, sb, bpm, toks, key, mode, loop, metro, onCol, onBar, onStop} */
    const cs = o.toks.map(tk => T.chordOf(tk, o.key, o.mode)), steps = [];
    cs.forEach((c, bi) => {
      const v = voice(c);
      o.pat.forEach((tk, k) => steps.push({ beats: o.sb, play: t => { if (v && tk !== '-') hit(tk, v, c, t); }, ui: () => o.onCol(k, bi) }));
    });
    const bar = Math.max(1, Math.round(o.pat.length * o.sb));
    return A.run(steps, o.bpm, { loop: o.loop, metro: o.metro, bar, onStop: o.onStop });
  }

  /* ---------- detalle ---------- */
  function detail(el, r) {
    if (st.id !== r.id) { st.id = r.id; st.ver = 0; st.key = r.prog.key; st.pre = 0; st.bpm = 0; }
    const render = () => {
      const V = r.vers[st.ver], pat = V.pat.split(' '), sb = V.sb || r.sb, labs = (V.lab || r.lab).split(' ');
      const bp = V.bpm || r.bpm; if (!st.bpm || st.bpm < bp[0] - 20 || st.bpm > bp[1] + 20) st.bpm = bp[2];
      const mode = r.prog.mode, pre = PRESETS[mode], toks = st.pre === 0 && r.prog.t ? r.prog.t : pre[st.pre - 1][1];
      const cs = toks.map(tk => T.chordOf(tk, st.key, mode));
      el.innerHTML = `<button class="crumb" data-go="/ritmos">${S.icon('prev')}Ritmos</button>
        <div class="pagehead"><h1>${esc(r.n)}</h1><div class="row" style="margin-top:6px"><span class="badge">${r.meter}</span><span class="badge ${r.fid === 'compas' ? 't' : 's'}">${r.fid === 'compas' ? 'Compás confirmado' : 'Patrón didáctico'}</span><span class="badge">${esc(r.g)}</span></div></div>
        <div class="card">
          <p style="margin:0 0 10px">${esc(r.d)}</p>
          <p class="nt" style="margin:0 0 12px"><b>Dónde se usa:</b> ${esc(r.use)}</p>
          <div class="fld" style="margin:0 0 8px"><label>Versión</label>${U.seg('ver', r.vers.map((x, i) => ({ v: i, t: x.n })), st.ver, 'sm')}</div>
          <div class="neckwrap" style="padding:12px 8px;margin-top:6px">${gridHtml(pat, labs)}</div>
          <p class="nt">${esc(V.d)}</p>
          <div class="legend" style="margin-top:6px">${[...new Set(pat)].filter(t => t !== '-').map(t => `<span><b class="rs ${SYM[t][1]}" style="display:inline-grid;width:22px;height:22px;font-size:.85rem">${SYM[t][0]}</b> ${esc(NAMES[t])}</span>`).join('')}</div>
        </div>
        <div class="card">
          <h3>${S.icon('play')} Tócalo con acordes</h3>
          <div class="fld" style="margin-top:0"><label>Tonalidad (${mode === 'm' ? 'menor' : 'mayor'})</label>${U.keyPicker(st.key, mode, false)}</div>
          <div class="fld" style="margin-top:0"><label>Progresión (un compás por acorde)</label>${U.seg('pre', [{ v: 0, t: 'Sugerida' }].concat(pre.map((x, i) => ({ v: i + 1, t: x[0] }))), st.pre, 'sm')}</div>
          <div class="pbar" id="pb">${cs.map((c, i) => `<button class="pc fn${T.DIA[mode].fn[c.deg - 1] || 'T'}" data-act="chip" data-i="${i}"><div class="n">${esc(c.name)}</div><div class="g">${esc(c.roman)}</div></button>`).join('')}</div>
          <div class="row" style="gap:10px"><button class="btn p" data-act="play">${S.icon(A.running ? 'stop' : 'play')}<span>${A.running ? 'Detener' : 'Reproducir'}</span></button>
            <div class="tempo"><button class="ib" data-act="tm" aria-label="Más lento">${S.icon('minus')}</button><b id="bpm">${st.bpm}</b><button class="ib" data-act="tp" aria-label="Más rápido">${S.icon('plus')}</button><span class="nt" style="margin:0">BPM</span></div>
            <button class="btn sm" data-act="metro" aria-pressed="${st.metro}">${S.icon('metro')}Metrónomo</button>
            <button class="btn sm" data-act="loop" aria-pressed="${st.loop}">${S.icon('repeat')}Repetir</button></div>
          <p class="nt">Empieza despacio (reduce el tempo) y sube poco a poco. Mantén el movimiento de la mano siempre, aunque no toques las cuerdas.</p>
        </div>
        ${C.tip(r.vers.length > 1 ? 'Aprende primero la versión «' + r.vers[0].n + '»; cuando te salga sin pensar, pasa a las demás. Casi todas son el mismo esqueleto con pequeños cambios.' : 'Practica con el metrónomo y mueve la mano siempre, aunque no toques las cuerdas.')}`;
    };
    const stop = () => { clearTimeout(rt); A.stop(); };
    let rt = 0;
    const play = () => {
      if (A.running) { stop(); return; }
      const V = r.vers[st.ver], pat = V.pat.split(' '), sb = V.sb || r.sb, mode = r.prog.mode, pre = PRESETS[mode], toks = st.pre === 0 ? r.prog.t : pre[st.pre - 1][1];
      startPlay(el, { pat, sb, bpm: st.bpm, toks, key: st.key, mode, loop: st.loop, metro: st.metro,
        onCol: (k, bi) => { U.$$('.rc', el).forEach((n, j) => n.classList.toggle('act', j === k)); U.$$('#pb .pc', el).forEach((n, j) => n.classList.toggle('act', j === bi)); },
        onStop: () => { if (!el.isConnected) return; U.$$('.rc.act,#pb .pc.act', el).forEach(n => n.classList.remove('act')); const b = U.$('[data-act="play"]', el); if (b) b.innerHTML = S.icon('play') + '<span>Reproducir</span>'; } });
      const b = U.$('[data-act="play"]', el); if (b) b.innerHTML = S.icon('stop') + '<span>Detener</span>';
    };
    const restart = () => { clearTimeout(rt); rt = setTimeout(() => { if (A.running) { A.stop(); play(); } }, 350); };
    render();
    el.addEventListener('click', e => {
      const g = e.target.closest('[data-go]'); if (g) { U.go(g.dataset.go); return; }
      const kb = e.target.closest('[data-act="key"]'); if (kb) { stop(); st.key = +kb.dataset.v; render(); return; }
      const sb = e.target.closest('[data-seg] button');
      if (sb) { const n = sb.parentNode.dataset.seg; stop(); if (n === 'ver') { st.ver = +sb.dataset.v; st.bpm = 0; } if (n === 'pre') st.pre = +sb.dataset.v; render(); return; }
      const a = e.target.closest('[data-act]'); if (!a) return;
      const k = a.dataset.act;
      if (k === 'play') play();
      if (k === 'loop') { st.loop = !st.loop; a.setAttribute('aria-pressed', st.loop); }
      if (k === 'metro') { st.metro = !st.metro; a.setAttribute('aria-pressed', st.metro); if (A.running) restart(); }
      if (k === 'tm' || k === 'tp') { const bp = (r.vers[st.ver].bpm || r.bpm); st.bpm = Math.max(Math.max(30, bp[0] - 20), Math.min(bp[1] + 20, st.bpm + (k === 'tp' ? 4 : -4))); U.$('#bpm', el).textContent = st.bpm; if (A.running) restart(); }
      if (k === 'chip') { const mode = r.prog.mode, pre = PRESETS[mode], toks = st.pre === 0 ? r.prog.t : pre[st.pre - 1][1], c = T.chordOf(toks[+a.dataset.i], st.key, mode), v = voice(c); v && C.strum(v.frets); }
    });
    return stop;
  }

  /* ---------- editor: crea y guarda tus propios ritmos ---------- */
  function editor(el) {
    const LAB = { 8: { '4/4': '1 y 2 y 3 y 4 y', '2/4': '1 e y a 2 e y a' }, 6: { '6/8': '1 y a 2 y a', '3/4': '1 y 2 y 3 y' }, 4: { '2/4': '1 y 2 y' } };
    const labs = () => ((LAB[ed.slots] || {})[ed.meter] || Array.from({ length: ed.slots }, (_, i) => i + 1).join(' ')).split(' ');
    let rt = 0;
    const stop = () => { clearTimeout(rt); A.stop(); };
    const render = () => {
      const pre = PRESETS[ed.mode];
      el.innerHTML = C.head('Ritmos', 'Crea tu propio rasgueo y escúchalo con acordes') +
        U.seg('tab', [{ v: 'lista', t: 'Ritmos', i: 'hand' }, { v: 'crear', t: 'Crear el mío', i: 'edit' }], 'crear') +
        `<div class="card" style="margin-top:14px"><h3>${S.icon('edit')} Tu patrón</h3>
          <p class="nt" style="margin:0 0 10px">Toca cada casilla para cambiar su golpe: silencio → abajo → arriba → chasquido → suave… Puedes crear un rasgueo, un patrón de bajo-acorde o un arpegio.</p>
          <div class="row"><div class="fld" style="margin:0"><label>Compás</label>${U.seg('meter', [{ v: '4/4', t: '4/4' }, { v: '2/4', t: '2/4' }, { v: '3/4', t: '3/4' }, { v: '6/8', t: '6/8' }], ed.meter, 'sm')}</div>
          <div class="fld" style="margin:0"><label>Casillas por compás</label>${U.seg('slots', [4, 6, 8].map(x => ({ v: x, t: String(x) })), ed.slots, 'sm')}</div></div>
          <div class="neckwrap" style="padding:12px 8px;margin-top:12px">${gridHtml(ed.pat, labs(), 'edit')}</div>
          <div class="legend" style="margin-top:8px">${ORDER.map(t => `<span><b class="rs ${SYM[t][1]}" style="display:inline-grid;width:22px;height:22px;font-size:.85rem">${SYM[t][0]}</b> ${esc(NAMES[t])}</span>`).join('')}</div>
          <div class="fld"><label>Nombre</label><input id="nm" class="inp" value="${esc(ed.n)}" maxlength="40" aria-label="Nombre del ritmo"></div>
          <div class="fld" style="margin-top:0"><label>Tonalidad y acordes de prueba</label>${U.seg('emode', [{ v: 'M', t: 'Mayor' }, { v: 'm', t: 'Menor' }], ed.mode, 'sm')}${U.keyPicker(ed.key, ed.mode, false)}${U.seg('epre', pre.map((x, i) => ({ v: i, t: x[0] })), ed.pre, 'sm')}</div>
          <div class="row" style="gap:10px"><button class="btn p" data-act="play">${S.icon(A.running ? 'stop' : 'play')}<span>${A.running ? 'Detener' : 'Reproducir'}</span></button>
            <div class="tempo"><button class="ib" data-act="tm">${S.icon('minus')}</button><b id="bpm">${ed.bpm}</b><button class="ib" data-act="tp">${S.icon('plus')}</button><span class="nt" style="margin:0">BPM</span></div>
            <button class="btn" data-act="save">${S.icon('check')}Guardar</button></div>
        </div>
        ${U.st.myr.length ? `<div class="card"><h3>Mis ritmos guardados</h3><div class="plist">${U.st.myr.map((x, i) => `<div class="pitem" style="display:flex;gap:10px;align-items:center;justify-content:space-between"><div><b>${esc(x.n)}</b> <span class="badge">${esc(x.meter)}</span><div class="pg">${esc(x.pat.map(t => (SYM[t] || ['?'])[0]).join(' '))}</div></div><div class="row"><button class="btn sm" data-act="load" data-i="${i}">Abrir</button><button class="btn sm dg" data-act="del" data-i="${i}">${S.icon('trash')}</button></div></div>`).join('')}</div></div>` : ''}`;
    };
    const play = () => {
      if (A.running) { stop(); return; }
      const toks = PRESETS[ed.mode][ed.pre][1];
      startPlay(el, { pat: ed.pat, sb: ed.sb, bpm: ed.bpm, toks, key: ed.key, mode: ed.mode, loop: true, metro: false,
        onCol: (k, bi) => U.$$('.rc', el).forEach((n, j) => n.classList.toggle('act', j === k)),
        onStop: () => { if (!el.isConnected) return; U.$$('.rc.act', el).forEach(n => n.classList.remove('act')); const b = U.$('[data-act="play"]', el); if (b) b.innerHTML = S.icon('play') + '<span>Reproducir</span>'; } });
      const b = U.$('[data-act="play"]', el); if (b) b.innerHTML = S.icon('stop') + '<span>Detener</span>';
    };
    const fit = () => { while (ed.pat.length < ed.slots) ed.pat.push('-'); ed.pat.length = ed.slots; ed.sb = ed.meter === '6/8' ? 0.5 : (ed.meter === '3/4' ? 0.5 : ed.slots === 8 && ed.meter === '2/4' ? 0.25 : ed.slots === 4 && ed.meter === '2/4' ? 0.5 : 0.5); };
    fit(); render();
    el.addEventListener('click', e => {
      const sb = e.target.closest('[data-seg] button');
      if (sb) { const n = sb.parentNode.dataset.seg; if (n === 'tab') { stop(); U.go(sb.dataset.v === 'crear' ? '/ritmos/crear' : '/ritmos'); return; }
        stop(); if (n === 'meter') ed.meter = sb.dataset.v; if (n === 'slots') ed.slots = +sb.dataset.v; if (n === 'emode') { ed.mode = sb.dataset.v; ed.pre = 0; ed.key = sb.dataset.v === 'm' ? 9 : 0; } if (n === 'epre') ed.pre = +sb.dataset.v; fit(); render(); return; }
      const kb = e.target.closest('[data-act="key"]'); if (kb) { stop(); ed.key = +kb.dataset.v; render(); return; }
      const a = e.target.closest('[data-act]'); if (!a) return;
      const k = a.dataset.act;
      if (k === 'cell') { const i = +a.dataset.i; ed.pat[i] = ORDER[(ORDER.indexOf(ed.pat[i]) + 1) % ORDER.length]; const was = A.running; stop(); render(); if (was) play(); }
      if (k === 'play') { const nm = U.$('#nm', el); if (nm) ed.n = nm.value; play(); }
      if (k === 'tm' || k === 'tp') { ed.bpm = Math.max(40, Math.min(180, ed.bpm + (k === 'tp' ? 4 : -4))); U.$('#bpm', el).textContent = ed.bpm; if (A.running) { clearTimeout(rt); rt = setTimeout(() => { if (A.running) { A.stop(); play(); } }, 350); } }
      if (k === 'save') { ed.n = (U.$('#nm', el).value || 'Mi ritmo').trim(); const x = JSON.parse(JSON.stringify(ed)), i = U.st.myr.findIndex(y => y.n === x.n); if (i >= 0) U.st.myr[i] = x; else U.st.myr.push(x); U.save('myr'); U.toast('Ritmo guardado', 'ok'); render(); }
      if (k === 'load') { Object.assign(ed, JSON.parse(JSON.stringify(U.st.myr[+a.dataset.i]))); stop(); fit(); render(); }
      if (k === 'del') { U.st.myr.splice(+a.dataset.i, 1); U.save('myr'); render(); }
    });
    return stop;
  }
})(self.G = self.G || {});
