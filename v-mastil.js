/* v-mastil.js · escalas en el mástil, arpegios con tablatura y figuras de requinto */
(function (G) {
  'use strict';
  const T = G.T, S = G.S, A = G.A, U = G.U, C = G.C, esc = S.esc;
  const SC = [['pentm', 'Pent. menor'], ['pentM', 'Pent. mayor'], ['blues', 'Blues'], ['mayor', 'Mayor'], ['menor', 'Menor nat.'], ['armonica', 'Armónica'], ['melodica', 'Melódica'], ['dorico', 'Dórico'], ['frigio', 'Frigio'], ['lidio', 'Lidio'], ['mixolidio', 'Mixolidio'], ['bluesM', 'Blues mayor']];
    const ar = { root: 0, q: 'M', vi: 0, pat: 'pima' };
  const rq = { root: 0, q: 'M', set: '123', i: 0 };

  U.view('mastil', 'Mástil', (el, p) => {
    const tab = ['escalas', 'arpegios', 'requinto', 'solos'].includes(p[0]) ? p[0] : 'escalas';
    el.innerHTML = C.head('Mástil', 'Escalas, arpegios, requinto y solos sobre el diapasón') +
      U.seg('tab', [{ v: 'escalas', t: 'Escalas', i: 'neck' }, { v: 'arpegios', t: 'Arpegios', i: 'hand' }, { v: 'requinto', t: 'Requinto', i: 'pick' }, { v: 'solos', t: 'Solos', i: 'solo' }], tab) + '<div id="body" style="margin-top:14px"></div>';
    const body = U.$('#body', el);
    ({ escalas: scales, arpegios: arps, requinto: requinto, solos: b => G.Solos(b, p[1]) })[tab](body);
    el.addEventListener('click', e => {
      const sb = e.target.closest('[data-seg="tab"] button');
      if (sb) { U.go('/mastil/' + sb.dataset.v); return; }
      body._click && body._click(e);
    });
    return () => { body._off && body._off(); };
  });

  /* toca una nota del mástil al pulsarla */
  const hit = e => { const g = e.target.closest('.nd'); if (!g) return false; if (A.init()) A.note(T.midiAt(+g.dataset.s, +g.dataset.f), 0, 1.6, 0.55); return true; };

  /* ---------- escalas ---------- */
  const PATS = [
    { v: 'esc', t: 'Escala', d: 'La escala de siempre, nota por nota.' },
    { v: '3', t: 'Terceras', k: 2, d: 'Cada nota con la que está dos grados arriba: 1-3, 2-4, 3-5… Entrena los saltos cortos y el oído para armonías en terceras (las más usadas en solos con dos voces).' },
    { v: '4', t: 'Cuartas', k: 3, d: 'Saltos de tres grados: 1-4, 2-5, 3-6… Suena abierto y moderno; es la base de muchos licks de rock y jazz.' },
    { v: '5', t: 'Quintas', k: 4, d: 'Saltos de cuatro grados: 1-5, 2-6… Los saltos más amplios; ayudan a ver las cuerdas “vecinas” del mástil.' },
    { v: '6', t: 'Sextas', k: 5, d: 'Saltos de cinco grados: 1-6, 2-7… Sonido dulce, típico de las armonías en sextas.' },
    { v: '7', t: 'Séptimas', k: 6, d: 'Saltos de seis grados: 1-7, 2-8… Saltos grandes y tensos, buenos para soltar la mano.' },
    { v: '8', t: 'Octavas', k: 'oct', d: 'Cada nota con su misma nota una octava arriba. Ayuda a reconocer dónde se repite cada nota en el mástil.' },
    { v: 'g3', t: 'Grupos de 3', g: 3, d: 'Tres notas seguidas y se avanza un grado: 1-2-3, 2-3-4, 3-4-5… Es el clásico ejercicio de velocidad y limpieza.' },
    { v: 'g4', t: 'Grupos de 4', g: 4, d: 'Cuatro notas seguidas: 1-2-3-4, 2-3-4-5… Ideal para trabajar los cuatro dedos.' },
    { v: 'tri', t: 'Arpegios por grado', tri: 1, d: 'Sobre cada grado se toca 1-3-5 de la escala (las notas del acorde de ese grado). Así enlazas escala y arpegios en toda la posición.' }
  ];
  const sc = { root: 9, id: 'pentm', pos: 0, labels: 'name', nps: 0, pat: 'esc', dir: 'up', bpm: 90, loop: false };

  /* recorrido de la escala: n notas por cuerda, de la 6ª a la 1ª, desde un traste de la 6ª cuerda */
  function buildPath(s, f0, i0, nps, maxF) {
    const semis = s.def.s, n = semis.length, line = [], m0 = T.OPEN[0] + f0;
    let k = 0;
    for (let st = 0; st < 6; st++) for (let j = 0; j < nps; j++, k++) {
      const idx = i0 + k, midi = m0 + semis[idx % n] + 12 * Math.floor(idx / n) - semis[i0], f = midi - T.OPEN[st];
      if (f < 0 || f > maxF) return line;
      line.push({ s: st, f, midi, deg: idx % n });
    }
    return line;
  }
  function seqOf(N, P, n, down) {
    const out = [], idx = i => down ? N - 1 - i : i;      /* en descendente se recorre al revés */
    const add = (...a) => a.forEach(i => out.push(idx(i)));
    if (P.v === 'esc') for (let i = 0; i < N; i++) add(i);
    else if (P.g) for (let i = 0; i + P.g <= N; i++) for (let j = 0; j < P.g; j++) add(i + j);
    else if (P.tri) for (let i = 0; i + 4 < N; i++) add(i, i + 2, i + 4);
    else { const d = P.k === 'oct' ? n : P.k; for (let i = 0; i + d < N; i++) add(i, i + d); }
    return out;
  }
  const MAXF = 17;

  function scales(body) {
    let neckEl = null, seqEl = null, prev = null, wrap = null, rt = 0, cur = null;
    const stopAll = () => { clearTimeout(rt); A.stop(); };
    const render = () => {
      const s = T.scale(sc.root, sc.id), def = s.def, pcs = s.pcs, n = pcs.length, auto = n <= 6 ? 2 : 3, nps = sc.nps || auto;
      const roots6 = [];
      for (let f = 0; f <= 12; f++) { const i = pcs.indexOf(T.pcAt(0, f)); if (i >= 0) roots6.push({ f, i }); }
      const posList = roots6.filter(x => x.f + 4 <= 17).slice(0, n);
      if (typeof sc.pos === 'number' && sc.pos > posList.length) sc.pos = 0;
      const linked = sc.pos === 'L', single = typeof sc.pos === 'number' && sc.pos > 0;
      const mk = (x, k) => buildPath(s, x.f, x.i, k, MAXF);
      /* líneas a tocar: una posición, o todas enlazadas una tras otra */
      const lines = linked ? posList.map(x => mk(x, auto)) : [mk(single ? posList[sc.pos - 1] : posList[0], nps)];
      const inPath = new Set(); if (single) lines[0].forEach(x => inPath.add(x.s + ',' + x.f));
      const P = PATS.find(x => x.v === sc.pat);
      /* secuencia completa (índices por segmento) */
      let seq = [];
      const segs = lines.map((l, i) => ({ l, i })), order = sc.dir === 'down' ? segs.slice().reverse() : segs;
      const run = (down) => (down ? segs.slice().reverse() : segs).forEach(g => { const q = seqOf(g.l.length, P, n, down); q.forEach(ix => seq.push(g.l[ix])); });
      if (sc.dir === 'up') run(false); else if (sc.dir === 'down') run(true); else { run(false); const top = seq.length; run(true); if (P.v === 'esc' && !linked && seq.length > top) seq.splice(top, 1); }
      cur = { seq };
      const dots = T.onNeck(pcs, 0, MAXF).map(nn => {
        const idx = pcs.indexOf(T.pcAt(nn.s, nn.f)), nt = s.notes[idx];
        let cls = idx === 0 ? 'r' : (nt.semi === 6 && sc.id.startsWith('blues') ? 'bl' : (nt.deg === 3 ? 't' : nt.deg === 5 && nt.semi === 7 ? 'f' : ''));
        if (single && !inPath.has(nn.s + ',' + nn.f)) cls = 'dim';
        return { s: nn.s, f: nn.f, cls, label: sc.labels === 'deg' ? nt.label : nt.name };
      });
      const bands = linked ? posList.map((x, i) => { const l = mk(x, auto), fs = l.map(q => q.f); return fs.length ? { n: i + 1, a: Math.min(...fs), b: Math.max(...fs) } : null; }).filter(Boolean) : [];
      const names = seq.map(q => s.notes[q.deg].name);
      const dirT = [{ v: 'up', t: 'Subir', i: 'up' }, { v: 'down', t: 'Bajar', i: 'down' }, { v: 'both', t: 'Subir y bajar', i: 'updown' }];
      const running = A.running;
      body.innerHTML = `
        <div class="card">
          <div class="fld" style="margin-top:0"><label>Nota de partida (raíz)</label>${U.keyPicker(sc.root, T.SCALES[sc.id].minor ? 'm' : 'M', false)}</div>
          <div class="fld" style="margin-bottom:0"><label>Escala</label>${U.seg('sc', SC.map(x => ({ v: x[0], t: x[1] })), sc.id)}</div>
        </div>
        <div class="card">
          <div class="row" style="justify-content:space-between"><h3 style="margin:0">${esc(s.notes[0].name)} ${esc(def.n.toLowerCase())}</h3>
            <div class="row"><button class="btn p sm" data-act="play">${S.icon(running ? 'stop' : 'play')}<span>${running ? 'Detener' : 'Escuchar'}</span></button>${U.seg('lab', [{ v: 'name', t: 'Notas' }, { v: 'deg', t: 'Grados' }], sc.labels, 'sm')}</div></div>
          ${C.notes(s.notes, true)}
          <div class="fm" aria-label="Fórmula">${T.formula(sc.id).map(x => `<span class="st ${x === '½' ? 'h' : 'T'}">${x}</span>`).join('')}<span class="nt" style="margin:0 0 0 6px">T = tono · ½ = semitono</span></div>
          <div class="neckwrap" id="nk" style="margin-top:12px">${S.neck(dots, { from: 0, to: MAXF, names: true, bands, label: 'Escala sobre el mástil' })}</div>
          <div class="legend"><span><i class="r"></i>raíz</span><span><i class="t"></i>tercera</span><span><i class="f"></i>quinta</span><span><i class="s"></i>otras notas</span>${sc.id.startsWith('blues') ? '<span><i style="background:var(--bad)"></i>nota azul (♭5)</span>' : ''}<span><i style="background:#fff;border:3px solid var(--glow);width:8px;height:8px"></i>nota que suena</span></div>
          <p class="nt" style="margin-top:2px">Toca cualquier nota del mástil para escucharla.</p>
          <div class="fld"><label>Cómo verla</label>
            <div class="pos"><button data-act="pos" data-v="0" aria-pressed="${sc.pos === 0}">Todo</button><button data-act="pos" data-v="L" aria-pressed="${linked}">Enlazadas</button>${posList.map((_, i) => `<button data-act="pos" data-v="${i + 1}" aria-pressed="${sc.pos === i + 1}">Pos. ${i + 1}</button>`).join('')}</div>
            ${linked ? `<div class="row" style="margin:10px 0 4px">${posList.map((x, i) => `<button class="bchip" data-act="pos" data-v="${i + 1}"><i style="background:var(--b${i + 1})">${i + 1}</i>Pos. ${i + 1}</button>`).join('')}</div>
              <p class="nt">Cada banda de color es una posición. <b>Se solapan</b>: lo que es el final de una es el comienzo de la siguiente, y así recorres todo el mástil sin “saltos”. Reproduce para escuchar las posiciones una tras otra, o toca una para verla sola.</p>` :
              single ? `<p class="nt">Posición ${sc.pos}: empieza en el traste ${Math.max(posList[sc.pos - 1].f, 1)} de la 6ª cuerda. Se tocan ${nps} notas por cuerda, de la grave a la aguda.</p>` :
              `<p class="nt">Todo el mástil. Elige una posición para ver solo su figura, o “Enlazadas” para ver cómo se unen todas.</p>`}
          </div>
        </div>
        <div class="card">
          <h3>${S.icon('play')} Practicar la escala</h3>
          <p class="nt" style="margin:0 0 10px">Mientras suena, la nota actual se ilumina con un borde celeste en el mástil.</p>
          <div class="fld" style="margin-top:0"><label>Cómo tocarla</label>${U.seg('pat', PATS.map(x => ({ v: x.v, t: x.t })), sc.pat, 'sm')}
            <div class="ex" style="margin-top:8px;padding:10px 12px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);font-size:.9rem">${esc(P.d)}</div></div>
          <div class="ctl">
            <div>${U.seg('dir', dirT.map(x => ({ v: x.v, t: x.t })), sc.dir, 'sm')}</div>
            ${linked ? '' : `<div class="row" style="gap:6px"><span class="nt" style="margin:0">Notas por cuerda</span>${U.seg('nps', [2, 3, 4].map(x => ({ v: x, t: String(x) })), nps, 'sm')}</div>`}
          </div>
          ${linked ? '' : `<p class="nt">${nps === 3 ? '3 por cuerda es la forma clásica (cada posición queda en 5 trastes).' : nps === 2 ? '2 por cuerda “viaja” en diagonal por el mástil: es una forma de enlazar posiciones.' : '4 por cuerda estira la mano y recorre el mástil hacia los graves.'}</p>`}
          <div class="row" style="gap:10px;margin-top:10px"><button class="btn p" data-act="play">${S.icon(running ? 'stop' : 'play')}<span>${running ? 'Detener' : 'Reproducir'}</span></button>
            <div class="tempo"><button class="ib" data-act="tm" aria-label="Más lento">${S.icon('minus')}</button><b id="bpm">${sc.bpm}</b><button class="ib" data-act="tp" aria-label="Más rápido">${S.icon('plus')}</button><span class="nt" style="margin:0">BPM</span></div>
            <button class="btn sm" data-act="loop" aria-pressed="${sc.loop}">${S.icon('repeat')}Repetir</button></div>
          <div class="neckwrap" id="tw" style="margin-top:10px;padding:6px">${S.tab(seq.slice(0, 48).map(q => ({ n: [{ s: q.s, f: q.f }] })), { label: 'Tablatura del patrón' })}</div>
          <p class="nt">Tablatura del patrón${seq.length > 48 ? ' (primeras 48 notas)' : ''}: cada línea es una cuerda y el número, el traste.</p>
          <div class="seqline" id="sq" aria-label="Secuencia">${names.slice(0, 60).map((x, i) => `<span data-k="${i}">${esc(x)}</span>`).join('')}${names.length > 60 ? '<span>…</span>' : ''}</div>
        </div>
        ${C.tip(sc.id === 'pentm' || sc.id === 'blues' ? 'Prueba esta escala sobre un acorde ' + T.chordName(sc.root, 'm') + ' o sobre un blues en ' + T.noteName(sc.root) + '. La raíz (naranja) es tu nota de “casa”: vuelve a ella para cerrar las frases.' : 'La raíz (naranja) es la nota de reposo. Practica primero cada patrón en una sola posición y luego pasa a “Enlazadas”.')}`;
      neckEl = U.$('#nk', body); wrap = neckEl; seqEl = U.$('#sq', body); prev = null;
    };
    const dotAt = q => neckEl && neckEl.querySelector(`.nd[data-s="${q.s}"][data-f="${q.f}"]`);
    const play = () => {
      if (A.running) { stopAll(); return; }
      const seq = cur.seq, spb = 60 / sc.bpm;
      if (!seq.length) return;
      const steps = seq.map((q, k) => ({ beats: 0.5,
        play: t => A.note(q.midi, t, 1.4, 0.5),
        ui: () => {
          if (prev) { prev.classList.remove('act'); if (k > 0) prev.classList.add('played'); }
          if (k === 0) U.$$('.nd.played', neckEl).forEach(x => x.classList.remove('played'));
          const d = dotAt(q); prev = d;
          if (d) { d.classList.add('act'); const r = d.getBoundingClientRect(), w = wrap.getBoundingClientRect(); if (r.left < w.left + 30 || r.right > w.right - 30) wrap.scrollLeft += (r.left + r.width / 2) - (w.left + w.width / 2); }
          U.$$('#sq span', body).forEach(x => x.classList.toggle('on', +x.dataset.k === k));
          U.$$('#tw .c.on', body).forEach(x => x.classList.remove('on')); const tc = U.$(`#tw .c[data-i="${k}"]`, body);
          if (tc) { tc.classList.add('on'); const tw = U.$('#tw', body), r2 = tc.getBoundingClientRect(), w2 = tw.getBoundingClientRect(); if (r2.left < w2.left + 20 || r2.right > w2.right - 30) tw.scrollLeft += r2.left - w2.left - w2.width / 3; }
        } }));
      A.run(steps, sc.bpm, { loop: sc.loop, onStop: () => { if (body.isConnected) { U.$$('.nd.act,.nd.played', neckEl).forEach(x => x.classList.remove('act', 'played')); U.$$('#sq span,#tw .c', body).forEach(x => x.classList.remove('on')); prev = null; U.$$('[data-act="play"]', body).forEach(b => { b.innerHTML = S.icon('play') + '<span>' + (b.closest('.row') && b.classList.contains('sm') ? 'Escuchar' : 'Reproducir') + '</span>'; }); } } });
      U.$$('[data-act="play"]', body).forEach(b => { b.innerHTML = S.icon('stop') + '<span>Detener</span>'; });
    };
    render();
    body._off = () => { stopAll(); };
    const restart = () => { clearTimeout(rt); rt = setTimeout(() => { if (A.running) { A.stop(); render(); play(); } }, 350); };
    body._click = e => {
      if (hit(e)) return;
      const kb = e.target.closest('[data-act="key"]'); if (kb) { stopAll(); sc.root = +kb.dataset.v; sc.pos = 0; render(); return; }
      const sb = e.target.closest('[data-seg] button');
      if (sb) { const nm = sb.parentNode.dataset.seg; stopAll();
        if (nm === 'sc') { sc.id = sb.dataset.v; sc.pos = 0; sc.nps = 0; }
        if (nm === 'lab') sc.labels = sb.dataset.v;
        if (nm === 'pat') sc.pat = sb.dataset.v;
        if (nm === 'dir') sc.dir = sb.dataset.v;
        if (nm === 'nps') sc.nps = +sb.dataset.v;
        render(); return; }
      const a = e.target.closest('[data-act]'); if (!a) return;
      const k = a.dataset.act;
      if (k === 'pos') { stopAll(); sc.pos = a.dataset.v === 'L' ? 'L' : +a.dataset.v; render(); }
      if (k === 'play') play();
      if (k === 'loop') { sc.loop = !sc.loop; a.setAttribute('aria-pressed', sc.loop); }
      if (k === 'tm' || k === 'tp') { sc.bpm = Math.max(40, Math.min(220, sc.bpm + (k === 'tp' ? 5 : -5))); U.$('#bpm', body).textContent = sc.bpm; if (A.running) restart(); }
    };
  }

  /* ---------- arpegios ---------- */
  function tabHtml(frets, steps, activeIdx) {
    const seq = T.patternStrings(steps, frets), W = 3;
    const lines = [];
    for (let s = 5; s >= 0; s--) {
      let row = `<span class="tabs-lbl">${['E', 'B', 'G', 'D', 'A', 'E'][5 - s]}</span>|`;
      seq.forEach((st, k) => {
        const f = frets[st];
        let cell = st === s && f >= 0 ? String(f) : '-';
        cell = cell.padEnd(W, '-');
        row += (k === activeIdx && st === s && f >= 0) ? `<span class="on">${cell.slice(0, 1 + (cell.trim().length > 1 ? 1 : 0))}</span>${cell.slice(1 + (cell.trim().length > 1 ? 1 : 0))}` : cell;
      });
      lines.push(row + '|');
    }
    return lines.join('\n');
  }
  function arps(body) {
    let timer = null;
    const render = () => {
      const V = T.voicings(ar.root, ar.q).filter(v => v.frets.filter(f => f >= 0).length >= 5);
      if (ar.vi >= V.length) ar.vi = 0;
      const v = V[ar.vi], P = T.PATTERNS.find(x => x.id === ar.pat);
      body.innerHTML = `
        <div class="card">
          <div class="fld" style="margin-top:0"><label>Acorde</label>${U.keyPicker(ar.root, 'M', false)}</div>
          ${U.seg('q', [['M', 'Mayor'], ['m', 'Menor'], ['7', '7'], ['m7', 'm7'], ['M7', 'maj7'], ['sus4', 'sus4'], ['sus2', 'sus2']].map(x => ({ v: x[0], t: x[1] })), ar.q, 'sm')}
        </div>
        ${v ? `<div class="card">
          <div class="row" style="justify-content:space-between"><div><div class="bigchord">${esc(T.chordName(ar.root, ar.q))}</div><span class="nt">${esc(v.label)}</span></div><div class="row"><button class="btn p" data-act="play">${S.icon('play')}Reproducir arpegio</button></div></div>
          <div class="row" style="align-items:flex-start;margin-top:8px"><div style="width:130px">${S.chord(v, ar.root, ar.q, { label: 'Forma' })}</div>
          <div style="flex:1;min-width:230px"><div class="tab" id="tab" role="img" aria-label="Tablatura del arpegio">${tabHtml(v.frets, P.steps, -1)}</div>
          <p class="nt">Cada columna es una nota, de izquierda a derecha. Los números son los trastes (0 = cuerda al aire).</p></div></div>
          ${V.length > 1 ? `<div class="fld"><label>Forma del acorde</label><div class="pos">${V.map((x, i) => `<button data-act="vi" data-v="${i}" aria-pressed="${i === ar.vi}">${i + 1}</button>`).join('')}</div></div>` : ''}
          <div class="fld" style="margin-bottom:0"><label>Patrón de la mano derecha</label>${U.seg('pat', T.PATTERNS.map(x => ({ v: x.id, t: x.n })), ar.pat, 'sm')}
            <div class="ex" style="margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);font-size:.9rem">${C.lvl(P.level)} ${esc(P.desc)}</div></div>
        </div>
        ${C.tip('En la mano derecha: **p** = pulgar (bajo), **i** = índice, **m** = medio, **a** = anular. Mantén la forma del acorde presionada todo el tiempo y toca despacio con metrónomo.')}` : '<div class="card"><p>Para este acorde no hay una forma con las cuerdas suficientes. Prueba con otro.</p></div>'}`;
    };
    render();
    body._off = () => { clearInterval(timer); };
    body._click = e => {
      const kb = e.target.closest('[data-act="key"]'); if (kb) { A.stop(); ar.root = +kb.dataset.v; ar.vi = 0; render(); return; }
      const sb = e.target.closest('[data-seg] button');
      if (sb) { A.stop(); const n = sb.parentNode.dataset.seg; if (n === 'q') { ar.q = sb.dataset.v; ar.vi = 0; } if (n === 'pat') ar.pat = sb.dataset.v; render(); return; }
      const a = e.target.closest('[data-act]'); if (!a) return;
      if (a.dataset.act === 'vi') { A.stop(); ar.vi = +a.dataset.v; render(); }
      if (a.dataset.act === 'play') {
        if (A.running) { A.stop(); return; }
        const V = T.voicings(ar.root, ar.q).filter(v => v.frets.filter(f => f >= 0).length >= 5), v = V[ar.vi], P = T.PATTERNS.find(x => x.id === ar.pat);
        const seq = T.patternStrings(P.steps, v.frets), tabEl = U.$('#tab', body);
        const steps = seq.map((s, k) => ({ beats: 0.5, play: t => { const f = v.frets[s]; if (f >= 0) A.note(T.OPEN[s] + f, t, 2, 0.5); }, ui: () => { tabEl.innerHTML = tabHtml(v.frets, P.steps, k); } }));
        A.run(steps.concat(steps), 96, { loop: false, onStop: () => { if (tabEl.isConnected) tabEl.innerHTML = tabHtml(v.frets, P.steps, -1); } });
      }
    };
  }

  /* ---------- requinto ---------- */
  function requinto(body) {
    const render = () => {
      const set = T.SETS.find(x => x.id === rq.set), list = T.triads(rq.root, rq.q, set.s), name = T.chordName(rq.root, rq.q);
      if (rq.i >= list.length) rq.i = 0;
      const Q = T.Q[rq.q], tones = Q.s.length > 3 && rq.q !== '6' && rq.q !== 'add9' ? [0, 1, 3] : [0, 1, 2];
      const ct = T.chordTones(rq.root, rq.q);
      body.innerHTML = `
        <div class="card">
          <p style="margin:0 0 6px"><b>Figuras de requinto</b>: en lugar de tocar el acorde completo, se toca una <b>tríada de tres notas en tres cuerdas vecinas</b> y se mueve por el mástil. Cada acorde tiene tres formas (una por inversión) que se repiten una octava más arriba.</p>
          <div class="fld"><label>Acorde</label>${U.keyPicker(rq.root, 'M', false)}</div>
          ${U.seg('q', [['M', 'Mayor'], ['m', 'Menor'], ['7', '7'], ['m7', 'm7'], ['dim', 'dim'], ['M7', 'maj7']].map(x => ({ v: x[0], t: x[1] })), rq.q, 'sm')}
          <div class="fld" style="margin-bottom:0"><label>Cuerdas a usar</label>${U.seg('set', T.SETS.map(x => ({ v: x.id, t: x.n })), rq.set, 'sm')}<p class="nt">${esc(set.d)}. Para requinto se usan sobre todo las cuerdas 1ª-2ª-3ª y 2ª-3ª-4ª.</p></div>
        </div>
        <div class="card">
          <div class="row" style="justify-content:space-between"><div><div class="bigchord">${esc(name)}</div><span class="nt">${esc(tones.map(i => ct[i].name).join(' · '))}${tones[2] === 3 ? ' (sin quinta)' : ''}</span></div>
            <div class="row"><button class="btn p" data-act="all">${S.icon('play')}Escuchar las ${list.length} figuras</button></div></div>
          <div class="tri" style="margin-top:12px">${list.map((t, i) => {
            const lo = Math.max(0, t.lo - 1);
            const dots = t.set.map((s, k) => { const role = T.pcAt(s, t.frets[s]) === rq.root ? 'r' : ''; return { s, f: t.frets[s], cls: role || (T.mod(T.pcAt(s, t.frets[s]) - rq.root) === Q.s[tones[1]] ? 't' : 'f'), label: ct.find(c => c.pc === T.pcAt(s, t.frets[s])).name }; });
            const hasOpen = t.set.some(s => t.frets[s] === 0), from = hasOpen ? 0 : t.lo, to = Math.max(from + 3, ...t.set.map(s => t.frets[s]));
            return `<div class="tc"><div class="th"><b>${esc(T.INV[t.inv])}</b><span>traste ${t.lo === 0 ? 'al aire' : t.lo}</span></div><div class="neckwrap" style="border:0;background:none;padding:0">${S.neck(dots, { from: Math.max(from, 0), to, label: 'Figura ' + (i + 1) })}</div><button class="btn sm" style="width:100%;margin-top:4px" data-act="tp" data-i="${i}">${S.icon('play')}Escuchar</button></div>`;
          }).join('')}</div>
          ${list.length === 0 ? '<p class="nt">No hay figuras en estas cuerdas para este acorde.</p>' : ''}
          <p class="nt">Amarillo = raíz · verde = tercera · violeta = quinta/séptima. Toca solo las tres cuerdas marcadas; las otras no suenan.</p>
        </div>
        ${C.tip('Aprende primero una sola inversión en las cuerdas 1ª-2ª-3ª. Luego deslízala siguiendo la progresión (por ejemplo I – IV – V): las notas guía se mueven poco y el sonido es muy fluido, como en el requinto.')}`;
    };
    render();
    body._click = e => {
      if (hit(e)) return;
      const kb = e.target.closest('[data-act="key"]'); if (kb) { A.stop(); rq.root = +kb.dataset.v; render(); return; }
      const sb = e.target.closest('[data-seg] button');
      if (sb) { A.stop(); const n = sb.parentNode.dataset.seg; if (n === 'q') rq.q = sb.dataset.v; if (n === 'set') rq.set = sb.dataset.v; render(); return; }
      const a = e.target.closest('[data-act]'); if (!a) return;
      const set = T.SETS.find(x => x.id === rq.set), list = T.triads(rq.root, rq.q, set.s);
      if (a.dataset.act === 'tp') { const t = list[+a.dataset.i]; if (t && A.init()) A.strum(T.voiceMidi(t.frets), 0, 'down', 0.06); }
      if (a.dataset.act === 'all') {
        if (A.running) { A.stop(); return; }
        const cards = U.$$('.tc', body);
        A.run(list.map((t, i) => ({ beats: 1.5, play: w => A.strum(T.voiceMidi(t.frets), w, 'down', 0.07), ui: () => cards.forEach((c, j) => { c.style.borderColor = j === i ? 'var(--acc)' : ''; }) })), 80, { onStop: () => cards.forEach(c => { c.style.borderColor = ''; }) });
      }
    };
  }
})(self.G = self.G || {});
