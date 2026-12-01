/* v-prog.js · progresiones completas (de básicas a complejas) y tu cuaderno */
(function (G) {
  'use strict';
  const T = G.T, S = G.S, A = G.A, U = G.U, C = G.C, esc = S.esc;
  let lvFilter = '0';

  const fnOf = (c, mode) => c.sec ? 'D' : T.DIA[mode].fn[c.deg - 1];
  const chordsOf = (item, key) => item.t.map(tok => T.chordOf(tok, key, item.mode));
  const names = (item, key) => chordsOf(item, key).map(c => c.name).join(' – ');
  const grades = item => item.t.map(T.prettyRoman).join(' – ');

  U.view('prog', 'Progresiones', (el, p) => {
    if (p[0] === 'cuaderno') { notebook(el); return () => A.stop(); }
    if (p[0]) { detail(el, G.PROGS.find(x => x.id === p[0]), false); return () => A.stop(); }
    return list(el, false);
  });

  /* ---------- lista ---------- */
  function list(el, nb) {
    const tabs = U.seg('tab', [{ v: 'prog', t: 'Progresiones', i: 'prog' }, { v: 'cuaderno', t: 'Mi cuaderno', i: 'book' }], nb ? 'cuaderno' : 'prog');
    const key = U.st.key;
    const item = (x, nbk) => {
      const k = key;
      return `<button class="pitem" data-open="${x.id}"><div class="ph"><b>${esc(x.n)}</b>${nbk ? '' : C.lvl(x.lv)}<span class="badge ${x.mode === 'm' ? 's' : ''}">${x.mode === 'm' ? 'Menor' : 'Mayor'}</span><span class="badge t">${x.t.length} acordes</span></div>
        <div class="pg">${esc(grades(x))}</div><div class="pg" style="color:var(--ink)">${esc(names(x, k))}</div></button>`;
    };
    let body;
    {
      body = `<div class="row" style="margin-bottom:6px">${U.seg('lv', [{ v: '0', t: 'Todas' }].concat(G.LEVELS.map(l => ({ v: String(l.n), t: l.n + ' · ' + l.t }))), lvFilter, 'sm')}</div>
        <div class="fld" style="margin:6px 0 10px"><label>Ver los nombres de acordes en</label>${U.keyPicker(key, U.st.mode, false)}</div>` +
        G.LEVELS.filter(l => lvFilter === '0' || String(l.n) === lvFilter).map(l => `
          <h3 style="margin:18px 0 2px">${C.lvl(l.n)} Nivel ${l.n} · ${l.t}</h3><p class="nt" style="margin:0 0 10px">${l.d}</p>
          <div class="plist">${G.PROGS.filter(x => x.lv === l.n).map(x => item(x, false)).join('')}</div>`).join('');
    }
    el.innerHTML = C.head('Progresiones', 'Cada una se muestra completa, de principio a fin, y se toca en cualquier tonalidad') + tabs + '<div style="margin-top:14px">' + body + '</div>';
    el.addEventListener('click', e => {
      const sb = e.target.closest('[data-seg] button');
      if (sb) { const n = sb.parentNode.dataset.seg; if (n === 'tab') U.go('/prog' + (sb.dataset.v === 'cuaderno' ? '/cuaderno' : '')); if (n === 'lv') { lvFilter = sb.dataset.v; U.render(); } return; }
      const kb = e.target.closest('[data-act="key"]'); if (kb) { U.st.key = +kb.dataset.v; U.save('key'); U.render(); return; }
      const o = e.target.closest('[data-open]'); if (o) U.go('/prog/' + o.dataset.open);
    });
  }

  /* ---------- detalle y reproductor ---------- */
  const PAT = [
    { v: 'redonda', t: 'Un golpe', ev: [[0, 'down']] },
    { v: 'abajo', t: '↓ ↓ ↓ ↓', ev: [[0, 'down'], [1, 'down'], [2, 'down'], [3, 'down']] },
    { v: 'folk', t: '↓ ↓↑ ↑↓↑', ev: [[0, 'down'], [1, 'down'], [1.5, 'up'], [2.5, 'up'], [3, 'down'], [3.5, 'up']] },
    { v: 'arpegio', t: 'Arpegio', arp: true }
  ];
  function detail(el, item, nb) {
    if (!item) { U.go('/prog'); return; }
    let key = nb ? item.key : (item.mode === U.st.mode ? U.st.key : U.st.key), bpm = item.bpm, pat = 'redonda', metro = false, loop = true, active = -1;
    const back = nb ? '/prog/cuaderno' : '/prog';
    const html = () => {
      const cs = chordsOf(item, key), seen = new Map();
      cs.forEach(c => { const k = c.root + c.q; if (!seen.has(k)) seen.set(k, c); });
      const rows = item.bars ? 4 : 99;
      el.innerHTML = `
        <button class="crumb" data-act="back">${S.icon('prev')}${nb ? 'Mi cuaderno' : 'Progresiones'}</button>
        <div class="pagehead"><h1>${esc(item.n)}</h1><div class="row" style="margin-top:6px">${nb ? '' : C.lvl(item.lv) + `<span class="badge">Nivel ${item.lv}</span>`}<span class="badge ${item.mode === 'm' ? 's' : ''}">${esc(U.keyName(key, item.mode))}</span></div></div>
        <div class="card">
          <div class="fld" style="margin-top:0"><label>Tonalidad (${item.mode === 'm' ? 'menor' : 'mayor'})</label>${U.keyPicker(key, item.mode, false)}</div>
          <div class="pbar" id="pbar" aria-label="Progresión completa">
            ${item.rep ? '<span class="rep">‖:</span>' : ''}${cs.map((c, i) => `${i ? `<span class="ar">${S.icon('next')}</span>` : ''}<button class="pc fn${fnOf(c, item.mode)} ${c.sec ? 'sec' : ''}" data-i="${i}" data-act="chip" aria-label="${esc(c.name)}"><div class="n">${esc(c.name)}</div><div class="g">${esc(c.roman)}</div></button>`).join('')}${item.rep ? '<span class="rep">:‖</span>' : ''}
          </div>
          <p class="nt" style="margin:0 0 8px">${item.bars ? 'Cada acorde dura un compás de 4 tiempos.' : 'Cada acorde dura un compás de 4 tiempos.'} Color inferior: <span class="fnT"><b>tónica</b></span> · <span class="fnS"><b>subdominante</b></span> · <span class="fnD"><b>dominante</b></span>. Borde discontinuo = dominante secundaria.</p>
          <div class="row" style="gap:10px">
            <button class="btn p" id="bPlay">${S.icon('play')}<span>Reproducir</span></button>
            <div class="tempo"><button class="ib" data-act="tm" aria-label="Más lento">${S.icon('minus')}</button><b id="bpm">${bpm}</b><button class="ib" data-act="tp" aria-label="Más rápido">${S.icon('plus')}</button><span class="nt" style="margin:0">BPM</span></div>
            <button class="btn sm" data-act="metro" aria-pressed="${metro}">${S.icon('metro')}Metrónomo</button>
            <button class="btn sm" data-act="loop" aria-pressed="${loop}">${S.icon('repeat')}Repetir</button>
          </div>
          <div class="fld" style="margin-bottom:0"><label>Ritmo de la mano derecha</label>${U.seg('pat', PAT.map(x => ({ v: x.v, t: x.t })), pat, 'sm')}</div>
        </div>
        <div class="card"><h3>De qué se trata</h3><div class="explain">
          <div class="ex"><b>Qué es</b>${esc(item.desc)}</div>
          ${item.use ? `<div class="ex"><b>Dónde se usa</b>${esc(item.use)}</div>` : ''}
          ${item.ex ? `<div class="ex"><b>Ejemplo</b>${esc(item.ex)}</div>` : ''}
          <div class="ex"><b>En grados</b><span class="mono">${esc(grades(item))}</span> → en ${esc(U.keyName(key, item.mode))}: <span class="mono">${esc(cs.map(c => c.name).join(' – '))}</span></div>
        </div></div>
        <div class="card"><h3>Los acordes que necesitas (${seen.size})</h3>${C.legend()}<div class="voic">${[...seen.values()].map(c => { const v = T.voicings(c.root, c.q)[0]; return `<div class="vc"><div class="nm bigchord" style="font-size:1.3rem">${esc(c.name)}</div><div class="nt" style="margin:0 0 4px">${esc(c.roman)}</div>${v ? S.chord(v, c.root, c.q, { label: c.name }) : ''}${v ? `<div class="lb">${esc(v.label)}</div>` : ''}${v ? `<button class="pl" data-act="cplay" data-k="${c.root}|${c.q}" aria-label="Escuchar ${esc(c.name)}"></button>` : ''}</div>`; }).join('')}</div></div>
        <div class="card"><h3>Cómo leer cada acorde</h3><div class="explain">${[...new Set(item.t)].map(tok => explain(tok, item.mode, key)).join('')}</div></div>`;
      bind();
    };
    const sync = () => { const b = U.$('#bPlay', el); if (b) b.innerHTML = S.icon(A.running ? 'stop' : 'play') + `<span>${A.running ? 'Detener' : 'Reproducir'}</span>`; if (!A.running) U.$$('.pc', el).forEach(c => c.classList.remove('act')); };
    const play = () => {
      if (A.running) { A.stop(); return; }
      const cs = chordsOf(item, key), P = PAT.find(x => x.v === pat), spb = 60 / bpm;
      const steps = cs.map((c, i) => ({
        beats: 4,
        play: t => {
          const v = T.voicings(c.root, c.q)[0]; if (!v) return;
          if (P.arp) { const seq = T.patternStrings(T.PATTERNS[1].steps, v.frets); [0, .5, 1, 1.5, 2, 2.5].forEach((o, k) => { const s = seq[k], f = v.frets[s]; if (f >= 0) A.note(T.OPEN[s] + f, t + o * spb, 1.8, 0.45); }); }
          else P.ev.forEach(([o, d]) => A.chord(v.frets, t + o * spb, d));
        },
        ui: () => { U.$$('.pc', el).forEach((n, j) => n.classList.toggle('act', j === i)); }
      }));
      A.run(steps, bpm, { metro, loop, bar: 4, onStop: sync });
      sync();
    };
    const bind = () => {
      U.$('#bPlay', el).onclick = play; sync();
    };
    html();
    let rt = 0;
    const restart = () => { clearTimeout(rt); rt = setTimeout(() => { if (A.running) { A.stop(); play(); } }, 350); };
    el.addEventListener('click', e => {
      const sb = e.target.closest('[data-seg] button');
      if (sb && sb.parentNode.dataset.seg === 'pat') { pat = sb.dataset.v; U.$$('button', sb.parentNode).forEach(b => b.setAttribute('aria-selected', b === sb)); if (A.running) restart(); return; }
      const kb = e.target.closest('[data-act="key"]');
      if (kb) { A.stop(); key = +kb.dataset.v; if (!nb) { U.st.key = key; U.save('key'); } html(); return; }
      const a = e.target.closest('[data-act]'); if (!a) return;
      const k = a.dataset.act;
      if (k === 'back') U.go(back);
      if (k === 'tm' || k === 'tp') { bpm = Math.max(40, Math.min(200, bpm + (k === 'tp' ? 4 : -4))); U.$('#bpm', el).textContent = bpm; if (A.running) restart(); }
      if (k === 'metro') { metro = !metro; a.setAttribute('aria-pressed', metro); if (A.running) restart(); }
      if (k === 'loop') { loop = !loop; a.setAttribute('aria-pressed', loop); }
      if (k === 'chip') { const c = chordsOf(item, key)[+a.dataset.i], v = T.voicings(c.root, c.q)[0]; v && C.strum(v.frets); }
      if (k === 'cplay') { const [r, q] = a.dataset.k.split('|'), v = T.voicings(+r, q)[0]; v && C.strum(v.frets); }
    });
  }

  /* ---------- mi cuaderno: se elige la nota y aparece la página completa, como en los apuntes ---------- */
  let nbPat = 'redonda', nbBpm = 0, nbMetro = false, nbPlaying = null;
  function notebook(el) {
    const tabs = U.seg('tab', [{ v: 'prog', t: 'Progresiones', i: 'prog' }, { v: 'cuaderno', t: 'Mi cuaderno', i: 'book' }], 'cuaderno');
    const key = U.st.key, mode = U.st.mode, items = G.NOTEBOOK.filter(x => x.mode === mode);
    const isMinor = mode === 'm', kn = U.keyName(key, mode);
    const chordBar = (it) => {
      const cs = chordsOf(it, key);
      return `<div class="pbar">${cs.map((c, i) => `${i ? `<span class="ar">${S.icon('next')}</span>` : ''}<button class="pc fn${fnOf(c, mode)} ${c.sec ? 'sec' : ''}" data-act="chip" data-id="${it.id}" data-i="${i}" aria-label="${esc(c.name)}"><div class="n">${esc(c.name)}</div><div class="g">${esc(c.roman)}</div></button>`).join('')}</div>`;
    };
    const card = it => {
      const sc = it.kind === 'esc';
      let extra = '';
      if (sc) {
        const s = T.scale(key, isMinor ? 'menor' : 'mayor');
        extra = `<div class="nt" style="margin:0 0 6px">Escala de ${esc(kn)}</div>${C.notes(s.notes.map(n => ({ name: n.name })), false)}
          <div class="nt" style="margin:6px 0 0">Fórmula: <span class="mono">${T.formula(isMinor ? 'menor' : 'mayor').join(' – ')}</span></div>
          <div class="row" style="margin:8px 0 0"><button class="btn sm" data-act="scl">${S.icon('vol')}Escuchar la escala</button></div>`;
      }
      return `<div class="card nbc" data-id="${it.id}"><h3>${esc(sc ? 'Círculo de ' + kn + ' · escala' : it.n)}</h3>${extra}
        ${chordBar(it)}
        <p class="nt" style="margin:0 0 8px"><span class="mono">${esc(grades(it))}</span> · ${esc(it.note)}</p>
        <button class="btn p sm" data-act="go" data-id="${it.id}">${S.icon(nbPlaying === it.id && A.running ? 'stop' : 'play')}<span>${nbPlaying === it.id && A.running ? 'Detener' : 'Reproducir'}</span></button></div>`;
    };
    el.innerHTML = C.head('Progresiones', 'Elige la nota y aparece tu cuaderno completo en esa tonalidad') + tabs +
      `<div class="card" style="margin-top:14px"><div class="fld" style="margin:0"><label>Tonalidad de tu cuaderno</label>${U.keyPicker(key, mode, true)}</div>
        <div class="row" style="gap:10px;margin-top:12px"><div class="tempo"><button class="ib" data-act="tm" aria-label="Más lento">${S.icon('minus')}</button><b id="bpm">${nbBpm || 76}</b><button class="ib" data-act="tp" aria-label="Más rápido">${S.icon('plus')}</button><span class="nt" style="margin:0">BPM</span></div>
        <button class="btn sm" data-act="metro" aria-pressed="${nbMetro}">${S.icon('metro')}Metrónomo</button></div>
        <div class="fld" style="margin:10px 0 0"><label>Ritmo de la mano derecha</label>${U.seg('pat', PAT.map(x => ({ v: x.v, t: x.t })), nbPat, 'sm')}</div>
        <p class="nt" style="margin:10px 0 0">Cada acorde dura un compás de 4 tiempos. Toca un acorde para escucharlo.</p></div>
      <h2 style="margin:18px 0 8px">${esc(kn)}</h2>` + items.map(card).join('');
    if (!nbBpm) nbBpm = 76;
    const refresh = () => U.$$('.nbc [data-act="go"]', el).forEach(b => { const on = nbPlaying === b.dataset.id && A.running; b.innerHTML = S.icon(on ? 'stop' : 'play') + `<span>${on ? 'Detener' : 'Reproducir'}</span>`; });
    const play = id => {
      const it = items.find(x => x.id === id), P = PAT.find(x => x.v === nbPat), spb = 60 / nbBpm, cs = chordsOf(it, key), card = U.$(`.nbc[data-id="${id}"]`, el);
      nbPlaying = id;
      const steps = cs.map((c, i) => ({ beats: 4,
        play: t => { const v = T.voicings(c.root, c.q)[0]; if (!v) return;
          if (P.arp) { const seq = T.patternStrings(T.PATTERNS[1].steps, v.frets); [0, .5, 1, 1.5, 2, 2.5].forEach((o, k) => { const s2 = seq[k], f = v.frets[s2]; if (f >= 0) A.note(T.OPEN[s2] + f, t + o * spb, 1.8, 0.45); }); }
          else P.ev.forEach(([o, d]) => A.chord(v.frets, t + o * spb, d)); },
        ui: () => U.$$('.pc', card).forEach((n, j) => n.classList.toggle('act', j === i)) }));
      A.run(steps, nbBpm, { metro: nbMetro, loop: true, bar: 4, onStop: () => { U.$$('.pc', el).forEach(c => c.classList.remove('act')); refresh(); } });
      refresh();
    };
    let rt = 0;
    const restart = () => { clearTimeout(rt); rt = setTimeout(() => { if (A.running && nbPlaying) { const id = nbPlaying; A.stop(); play(id); } }, 350); };
    el.addEventListener('click', e => {
      const sb = e.target.closest('[data-seg] button');
      if (sb) { const n = sb.parentNode.dataset.seg;
        if (n === 'tab') U.go('/prog' + (sb.dataset.v === 'cuaderno' ? '/cuaderno' : ''));
        if (n === 'mode') { A.stop(); U.st.mode = sb.dataset.v; U.save('mode'); U.render(); }
        if (n === 'pat') { nbPat = sb.dataset.v; U.$$('button', sb.parentNode).forEach(b => b.setAttribute('aria-selected', b === sb)); if (A.running) restart(); }
        return; }
      const kb = e.target.closest('[data-act="key"]'); if (kb) { A.stop(); U.st.key = +kb.dataset.v; U.save('key'); U.render(); return; }
      const a = e.target.closest('[data-act]'); if (!a) return;
      const k = a.dataset.act;
      if (k === 'go') { if (A.running && nbPlaying === a.dataset.id) A.stop(); else play(a.dataset.id); }
      if (k === 'tm' || k === 'tp') { nbBpm = Math.max(40, Math.min(200, nbBpm + (k === 'tp' ? 4 : -4))); U.$('#bpm', el).textContent = nbBpm; if (A.running) restart(); }
      if (k === 'metro') { nbMetro = !nbMetro; a.setAttribute('aria-pressed', nbMetro); if (A.running) restart(); }
      if (k === 'chip') { const it = items.find(x => x.id === a.dataset.id), c = chordsOf(it, key)[+a.dataset.i], v = T.voicings(c.root, c.q)[0]; v && C.strum(v.frets); }
      if (k === 'scl') C.playScale(key, isMinor ? 'menor' : 'mayor');
    });
  }

  /* explicación de un grado concreto */
  function explain(tok, mode, key) {
    const c = T.chordOf(tok, key, mode), D = G.DEGTXT[mode];
    let txt;
    if (c.sec) txt = `Dominante secundaria: es el acorde V de “${T.prettyRoman(c.sec)}”. Apunta a ese acorde como si fuera su tónica pasajera y crea un impulso extra.`;
    else if (/^b/.test(tok) && mode === 'M') txt = 'Acorde prestado o de color (el bemol indica que baja medio tono respecto de la escala mayor). Da un giro inesperado.';
    else if (/^#/.test(tok)) txt = 'Acorde de paso cromático: conecta dos acordes con un movimiento de medio tono.';
    else txt = D[c.deg - 1];
    const q = G.QINFO[c.q];
    return `<div class="ex"><b>${esc(c.roman)} · ${esc(c.name)}</b>${esc(txt)} <span class="nt">${esc(q.use.split('. ')[0])}.</span></div>`;
  }
})(self.G = self.G || {});
