/* v-teoria.js · lecciones con herramientas interactivas */
(function (G) {
  'use strict';
  const T = G.T, S = G.S, A = G.A, U = G.U, C = G.C, esc = S.esc;
  const LES = G.LESSONS;

  U.view('teoria', 'Teoría', (el, p) => {
    const L = LES.find(x => x.id === p[0]);
    if (!L) return list(el);
    return lesson(el, L);
  });

  function list(el) {
    el.innerHTML = C.head('Teoría', 'Lecciones cortas con ejemplos que suenan') +
      `<div class="lessons">${LES.map((l, i) => `<button class="les ${U.st.done[l.id] ? 'done' : ''}" data-l="${l.id}"><span class="n">${U.st.done[l.id] ? S.icon('check') : i + 1}</span><span><b>${esc(l.t)}</b><span>${esc(l.sub)}</span></span></button>`).join('')}
      <button class="les" data-go="/prog/cuaderno"><span class="n">${S.icon('book')}</span><span><b>Tu cuaderno</b><span>Escalas y progresiones de tus apuntes, para tocarlas</span></span></button></div>`;
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-l]'); if (b) U.go('/teoria/' + b.dataset.l);
      const g = e.target.closest('[data-go]'); if (g) U.go(g.dataset.go);
    });
  }

  function lesson(el, L) {
    const i = LES.indexOf(L), prev = LES[i - 1], next = LES[i + 1];
    el.innerHTML = `<div class="lesson"><button class="crumb" data-go="/teoria">${S.icon('prev')}Todas las lecciones</button>
      <h2>${esc(L.t)}</h2><p class="lead">${esc(L.sub)}</p>${L.blocks.map(block).join('')}
      <div class="pn">${prev ? `<button class="btn" data-go="/teoria/${prev.id}">${S.icon('prev')}Anterior</button>` : '<span></span>'}
      <button class="btn p" data-done="${L.id}" data-next="${next ? next.id : ''}">${next ? 'Entendido · siguiente' : 'Terminar'}${S.icon(next ? 'next' : 'check')}</button></div></div>`;
    el.addEventListener('click', e => {
      const g = e.target.closest('[data-go]'); if (g) { U.go(g.dataset.go); return; }
      const d = e.target.closest('[data-done]');
      if (d) { C.done(d.dataset.done); U.toast('Lección vista', 'ok'); U.go(d.dataset.next ? '/teoria/' + d.dataset.next : '/teoria'); return; }
      const w = e.target.closest('.wd'); if (w) widget(w, e);
    });
    U.$$('.wd', el).forEach(draw);
  }

  /* ---------- bloques ---------- */
  let uid = 0;
  function block(b) {
    if (b.p) return `<p>${C.md(b.p)}</p>`;
    if (b.h) return `<h3>${esc(b.h)}</h3>`;
    if (b.tip) return C.tip(b.tip);
    const id = 'w' + (uid++);
    const wd = (type, attrs) => `<div class="card wd" data-w="${type}" id="${id}" ${attrs || ''}></div>`;
    if (b.chromatic) return wd('chrom');
    if (b.neckNat) return wd('neckNat');
    if (b.scale) return wd('scale', `data-id="${b.scale}" data-root="${b.scale.startsWith('men') || b.scale === 'armonica' || b.scale === 'melodica' || b.scale === 'pentm' || b.scale === 'blues' ? 4 : 0}"`);
    if (b.cmp) return wd('cmp', `data-ids="${b.cmp.join(',')}"`);
    if (b.dia) return wd('dia', `data-mode="${b.dia}" data-key="${b.dia === 'm' ? 4 : 0}" data-explain="${b.explain ? 1 : 0}" data-sel="0"`);
    if (b.modes) return wd('modes');
    if (b.fns) return wd('fns');
    if (b.circle) return wd('circle', 'data-i="0" data-m="M"');
    if (b.build) return wd('build', 'data-root="0" data-q="M"');
    if (b.intervals) return wd('intervals', 'data-root="0" data-sel="3"');
    if (b.ivscale) return wd('ivscale', 'data-root="0" data-m="mayor"');
    if (b.combine) return wd('combine', 'data-root="9" data-r="0"');
    if (b.go) return `<div style="margin:12px 0"><button class="btn p" data-go="${b.go[0]}">${S.icon('neck')}${esc(b.go[1])}</button></div>`;
    return '';
  }

  const IV = [
    { s: 1, n: '2ª menor', d: 'Un semitono: la distancia más pequeña. Muy tensa; empuja a resolver (como de Si a Do o de Mi a Fa).' },
    { s: 2, n: '2ª mayor', d: 'Un tono: el paso natural de la escala. Melódico y suave.' },
    { s: 3, n: '3ª menor', d: 'Da el color triste a los acordes y escalas menores.' },
    { s: 4, n: '3ª mayor', d: 'Define el acorde mayor: sonido alegre y estable.' },
    { s: 5, n: '4ª justa', d: 'Abierta y firme. Es la distancia entre dos cuerdas vecinas de la guitarra (salvo Sol–Si).' },
    { s: 6, n: 'Tritono (4ª aum. / 5ª dism.)', d: 'Tres tonos: el más inestable. Es el corazón del acorde de dominante (SOL7), que pide resolver.' },
    { s: 7, n: '5ª justa', d: 'La más estable después de la octava. Base de los acordes de potencia (power chords).' },
    { s: 8, n: '6ª menor', d: 'Dulce y nostálgica.' },
    { s: 9, n: '6ª mayor', d: 'Brillante y abierta.' },
    { s: 10, n: '7ª menor', d: 'Tensión suave; es la nota que convierte un mayor en acorde de séptima (SOL7).' },
    { s: 11, n: '7ª mayor', d: 'Muy tensa: casi pide subir a la octava. Es el color del acorde maj7.' },
    { s: 12, n: 'Octava', d: 'La misma nota, más aguda. En el mástil: 12 trastes o dos cuerdas más arriba y dos trastes adelante.' }
  ];
  const RECIPES = [
    { t: 'Menor pent. → menor natural', base: 'pentm', res: 'menor', d: 'Sumando la 2ª y la 6ª♭ a la pentatónica menor obtienes la escala menor natural completa.' },
    { t: 'Menor pent. → blues', base: 'pentm', res: 'blues', d: 'Con una sola nota más, la 5ª♭ (la “nota azul”), la pentatónica menor se convierte en la escala de blues.' },
    { t: 'Mayor pent. → mayor', base: 'pentM', res: 'mayor', d: 'La pentatónica mayor más la 4ª y la 7ª es la escala mayor completa.' },
    { t: 'Mayor pent. → blues mayor', base: 'pentM', res: 'bluesM', d: 'Añadir la 3ª♭ a la pentatónica mayor da el blues mayor: sonido country y soul.' },
    { t: 'Menor → armónica', base: 'menor', res: 'armonica', d: 'Subir la 7ª un semitono transforma la menor natural en armónica: crea la sensible y el V mayor.' },
    { t: 'Menor → melódica', base: 'menor', res: 'melodica', d: 'Subir la 6ª y la 7ª da la menor melódica, de sonido suave al subir.' }
  ];
  const DRAW = {
    chrom(w) {
      const sh = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      w.innerHTML = `<h3>Las 12 notas</h3><div class="notes">${sh.map(pc => `<button class="nn ${[1, 3, 6, 8, 10].includes(pc) ? '' : 'r'}" data-act="n" data-pc="${pc}" style="cursor:pointer"><i>${[1, 3, 6, 8, 10].includes(pc) ? 'sostenido' : 'natural'}</i><b>${esc(T.noteName(pc, 'sharp'))}</b></button>`).join('')}</div>
        <p class="nt">Toca cada nota para escucharla. Fíjate en que Mi → Fa y Si → Do están pegadas (medio tono) y no tienen nota intermedia.</p>`;
    },
    neckNat(w) {
      const nat = [0, 2, 4, 5, 7, 9, 11];
      const dots = T.onNeck(nat, 0, 12).map(n => ({ s: n.s, f: n.f, cls: T.pcAt(n.s, n.f) === 0 ? 'r' : '', label: T.noteName(T.pcAt(n.s, n.f), 'sharp') }));
      w.innerHTML = `<h3>Notas naturales en los primeros 12 trastes</h3><div class="neckwrap">${S.neck(dots, { from: 0, to: 12, names: true })}</div><p class="nt">Amarillo = Do. En el traste 12 todo se repite una octava más arriba.</p>`;
    },
    scale(w) {
      const root = +w.dataset.root, id = w.dataset.id, s = T.scale(root, id), mode = T.SCALES[id].minor ? 'm' : 'M';
      w.innerHTML = `<h3>${esc(s.notes[0].name)} ${esc(s.def.n.toLowerCase())}</h3>
        <div class="fld" style="margin-top:0">${U.keyPicker(root, mode, false)}</div>
        ${C.notes(s.notes, true)}
        <div class="fm">${T.formula(id).map(x => `<span class="st ${x === '½' ? 'h' : 'T'}">${x}</span>`).join('')}</div>
        <div class="row" style="margin-top:10px"><button class="btn p sm" data-act="ps">${S.icon('play')}Escuchar</button><button class="btn sm" data-go="/mastil/escalas">${S.icon('neck')}Ver en el mástil</button></div>`;
    },
    cmp(w) {
      const ids = w.dataset.ids.split(','), base = T.scale(4, ids[0]);
      w.innerHTML = `<h3>Comparación en mi (notas que cambian en color)</h3>` + ids.map(id => {
        const s = T.scale(4, id);
        return `<div class="row" style="margin:6px 0"><b style="min-width:120px">${esc(s.def.n)}</b><div class="notes" style="margin:0">${s.notes.map((n, i) => `<div class="nn ${n.pc !== base.notes[i].pc ? 'r' : ''}"><i>${esc(n.label)}</i><b>${esc(n.name)}</b></div>`).join('')}</div></div>`;
      }).join('') + `<p class="nt">Las notas resaltadas son las que difieren de la menor natural.</p>`;
    },
    dia(w) {
      const mode = w.dataset.mode, key = +w.dataset.key, sel = +w.dataset.sel, sev = w.dataset.sev === '1', ch = T.diatonic(key, mode, sev), c = ch[sel];
      w.innerHTML = `<h3>Acordes de ${esc(U.keyName(key, mode))}</h3>
        <div class="fld" style="margin-top:0">${U.keyPicker(key, mode, false)}</div>
        <div class="row" style="margin-bottom:8px">${U.seg('sev', [{ v: '0', t: 'Tríadas' }, { v: '1', t: 'Séptimas' }], sev ? '1' : '0', 'sm')}<button class="btn sm" data-act="pall">${S.icon('play')}Escuchar todos</button></div>
        <div class="pbar">${ch.map((x, i) => `<button class="pc fn${x.fn} ${i === sel ? 'act' : ''}" data-act="dc" data-i="${i}"><div class="n">${esc(T.chordName(x.root, x.q, x.sp))}</div><div class="g">${esc(T.prettyRoman(x.roman))}</div></button>`).join('')}</div>
        ${w.dataset.explain === '1' ? `<div class="explain"><div class="ex"><b>${esc(T.prettyRoman(c.roman))} · ${esc(T.chordName(c.root, c.q, c.sp))} · ${G.FN[c.fn].n}</b>${esc(G.DEGTXT[mode][sel])}</div></div>` : ''}`;
    },
    modes(w) {
      w.innerHTML = `<h3>Los modos sobre Do</h3><div class="explain">${G.MODES.map(m => { const s = T.scale(0, m.id); return `<div class="ex"><div class="row" style="justify-content:space-between"><b style="font-size:.95rem;text-transform:none;letter-spacing:0;color:var(--ink)">${esc(m.n)}</b><button class="btn sm" data-act="pm" data-id="${m.id}">${S.icon('play')}Escuchar</button></div><span class="mono">${esc(s.notes.map(n => n.name).join(' '))}</span><br>${esc(m.c)}</div>`; }).join('')}</div>`;
    },
    fns(w) {
      const k = (t, ex, ic) => `<div class="ex"><b class="fn${t}">${G.FN[t].n}</b>${esc(G.FN[t].c)}<br><span class="mono">${ex}</span></div>`;
      w.innerHTML = `<h3>Las tres funciones (ejemplo en Do mayor)</h3><div class="explain">${k('T', 'DO (I) · la (vi) · mi (iii)')}${k('S', 'FA (IV) · re (ii)')}${k('D', 'SOL (V) · SOL7 · si° (vii°)')}</div>`;
    },
    circle(w) {
      const i = +w.dataset.i, m = w.dataset.m, Cc = T.CIRCLE, pc = Cc.pc[i], mpc = (pc + 9) % 12;
      const key = m === 'M' ? pc : mpc, mode = m, sig = Cc.sig[i], ch = T.diatonic(key, mode, false);
      const nb = [(i + 11) % 12, (i + 1) % 12];
      w.innerHTML = `<h3>Círculo de quintas</h3><div class="row" style="align-items:center;justify-content:center;gap:18px">
        <div style="flex:1;min-width:240px;max-width:340px">${S.circle(i, m)}</div>
        <div style="flex:1;min-width:230px">
          ${U.seg('cm', [{ v: 'M', t: 'Mayor' }, { v: 'm', t: 'Menor relativa' }], m, 'sm')}
          <p style="margin:10px 0 2px"><b>${esc(Cc.maj[i])} mayor</b> ↔ relativa <b>${esc(Cc.min[i])} menor</b></p>
          <div class="sig" aria-label="Alteraciones">${sig === 0 ? '<i>sin alteraciones</i>' : T.keySig(sig).map(a => `<i>${esc(a)}</i>`).join('')}</div>
          <p class="nt">Vecinos (IV y V de ${esc(Cc.maj[i])}): <b>${esc(Cc.maj[nb[0]])}</b> y <b>${esc(Cc.maj[nb[1]])}</b>. El “triángulo” ${esc(Cc.maj[nb[0]])} – ${esc(Cc.maj[i])} – ${esc(Cc.maj[nb[1]])}.</p>
          <div class="pbar">${ch.map(x => `<span class="pc fn${x.fn}" style="min-width:48px"><div class="n" style="font-size:.95rem">${esc(T.chordName(x.root, x.q, x.sp))}</div><div class="g">${esc(T.prettyRoman(x.roman))}</div></span>`).join('')}</div>
        </div></div>`;
    },

    intervals(w) {
      const root = +w.dataset.root, sel = +w.dataset.sel, I = IV[sel], semis = I.s;
      /* cuerda donde cabe el intervalo en la zona baja del mástil */
      let st = 0, f0 = 0;
      for (const c of [0, 1, 2, 3]) { const f = T.mod(root - T.OPEN_PC[c]); if (f + semis <= 15) { st = c; f0 = f; break; } }
      const top = T.mod(root + semis), dots = [{ s: st, f: f0, cls: 'r', label: T.noteName(root, 'sharp') }, { s: st, f: f0 + semis, cls: 't', label: T.noteName(top, 'sharp') }];
      w.innerHTML = `<h3>Escucha los intervalos desde ${esc(T.noteName(root, 'sharp'))}</h3>
        <div class="fld" style="margin-top:0">${U.keyPicker(root, 'M', false)}</div>
        <div class="ivl">${IV.map((x, i) => `<button class="ivb" data-act="iv" data-i="${i}" aria-pressed="${i === sel}"><b>${esc(x.n)}</b><span>${x.s} semitonos</span></button>`).join('')}</div>
        <div class="card" style="margin:12px 0 0;box-shadow:none;background:var(--panel2)"><div class="row" style="justify-content:space-between"><div><div class="bigchord" style="font-size:1.7rem">${esc(I.n)}</div><span class="nt">${esc(T.noteName(root, 'sharp'))} → ${esc(T.noteName(top, 'sharp'))} · ${semis} semitonos${semis % 2 === 0 ? ' (' + semis / 2 + (semis === 2 ? ' tono' : ' tonos') + ')' : ''} · en la misma cuerda, ${semis} trastes de distancia</span></div>
          <div class="row"><button class="btn p sm" data-act="ivm">${S.icon('play')}Escuchar</button><button class="btn sm" data-act="ivh">${S.icon('chord')}Juntas</button></div></div>
          <p style="margin:10px 0 8px;font-size:.92rem">${esc(I.d)}</p>
          <div class="neckwrap" style="margin-top:6px">${S.neck(dots, { from: 0, to: Math.max(12, f0 + semis + 1), names: true, label: 'Intervalo en el mástil' })}</div></div>`;
    },
    ivscale(w) {
      const root = +w.dataset.root, id = w.dataset.m, s = T.scale(root, id);
      const IVN = ['1ª', '2ª m', '2ª M', '3ª m', '3ª M', '4ª J', 'tritono', '5ª J', '6ª m', '6ª M', '7ª m', '7ª M'];
      w.innerHTML = `<h3>${esc(s.notes[0].name)} ${esc(s.def.n.toLowerCase())} como intervalos</h3><div class="fld" style="margin-top:0">${U.keyPicker(root, id === 'menor' ? 'm' : 'M', false)}</div>
        ${U.seg('m', [{ v: 'mayor', t: 'Mayor' }, { v: 'menor', t: 'Menor natural' }], id, 'sm')}
        <div class="notes" style="margin-top:12px">${s.notes.map((n, i) => `<div class="nn ${i === 0 ? 'r' : ''}"><i>${IVN[n.semi]}</i><b>${esc(n.name)}</b></div>`).join('')}</div>
        <p class="nt">${id === 'mayor' ? 'La 3ª mayor (4 semitonos) es lo que hace sonar “alegre” a la escala mayor.' : 'La 3ª menor (3 semitonos), la 6ª menor y la 7ª menor dan el color triste de la menor.'}</p>
        <button class="btn p sm" data-act="ps">${S.icon('play')}Escuchar la escala</button>`;
    },
    combine(w) {
      const root = +w.dataset.root, r = +w.dataset.r, R = RECIPES[r], base = T.scale(root, R.base), res = T.scale(root, R.res);
      const bset = new Set(base.pcs), rset = new Set(res.pcs), add = res.notes.filter(n => !bset.has(n.pc)), rem = base.notes.filter(n => !rset.has(n.pc));
      w.innerHTML = `<h3>Una escala a partir de otra</h3><div class="fld" style="margin-top:0">${U.keyPicker(root, 'M', false)}</div>
        ${U.seg('r', RECIPES.map((x, i) => ({ v: i, t: x.t })), r, 'sm')}
        <p class="nt" style="margin-top:10px">Base: <b>${esc(base.notes[0].name)} ${esc(base.def.n.toLowerCase())}</b></p>${C.notes(base.notes, true)}
        <div class="row" style="margin:2px 0 6px"><span class="badge t">${rem.length ? 'cambia' : 'se añade'}</span><b>${add.map(n => esc(n.label + ' (' + n.name + ')')).join(' + ')}${rem.length ? ' · sale ' + rem.map(n => esc(n.label + ' (' + n.name + ')')).join(', ') : ''}</b></div>
        <p class="nt" style="margin:0 0 4px">Resultado: <b>${esc(res.notes[0].name)} ${esc(res.def.n.toLowerCase())}</b></p>
        <div class="notes">${res.notes.map(n => `<div class="nn ${bset.has(n.pc) ? '' : 'addn'}"><i>${esc(n.label)}</i><b>${esc(n.name)}</b></div>`).join('')}</div>
        <p style="font-size:.92rem;margin:8px 0">${esc(R.d)}</p>
        <div class="row"><button class="btn sm" data-act="cb">${S.icon('play')}Escuchar la base</button><button class="btn p sm" data-act="cr">${S.icon('play')}Escuchar el resultado</button><button class="btn sm" data-go="/mastil/escalas">${S.icon('neck')}Ver en el mástil</button></div>`;
    },
    build(w) {
      const root = +w.dataset.root, q = w.dataset.q, tones = T.chordTones(root, q), v = T.voicings(root, q)[0];
      w.innerHTML = `<h3>Construye un acorde</h3><div class="fld" style="margin-top:0">${U.keyPicker(root, 'M', false)}</div>
        ${U.seg('q', [['M', 'Mayor'], ['m', 'Menor'], ['dim', 'dim'], ['aug', 'aug'], ['7', '7'], ['m7', 'm7'], ['M7', 'maj7']].map(x => ({ v: x[0], t: x[1] })), q, 'sm')}
        <div class="row" style="margin-top:10px;align-items:flex-start"><div style="flex:1;min-width:220px"><div class="bigchord">${esc(T.chordName(root, q))}</div>${C.notes(tones, true)}<p class="nt">Fórmula: <b>${esc(G.QINFO[q].f)}</b> · ${esc(G.QINFO[q].feel)}</p>
          <p style="font-size:.9rem">${esc(G.QINFO[q].use)}</p><button class="btn p sm" data-act="pb">${S.icon('play')}Escuchar</button></div>
          ${v ? `<div style="width:130px">${S.chord(v, root, q, { label: 'Forma' })}</div>` : ''}</div>`;
    }
  };
  function draw(w) { DRAW[w.dataset.w](w); }

  function widget(w, e) {
    const type = w.dataset.w, a = e.target.closest('[data-act]'), sb = e.target.closest('[data-seg] button'), g = e.target.closest('[data-go]');
    if (g) { U.go(g.dataset.go); return; }
    if (e.target.closest('.nd')) { const n = e.target.closest('.nd'); if (A.init()) A.note(T.midiAt(+n.dataset.s, +n.dataset.f), 0, 1.6, 0.55); return; }
    const cg = e.target.closest('.cg');
    if (type === 'circle' && cg) { w.dataset.i = cg.dataset.i; draw(w); const i = +cg.dataset.i, m = w.dataset.m, pc = T.CIRCLE.pc[i]; const r = m === 'M' ? pc : (pc + 9) % 12, v = T.voicings(r, m === 'M' ? 'M' : 'm')[0]; v && C.strum(v.frets); return; }
    if (sb) {
      const n = sb.parentNode.dataset.seg, v = sb.dataset.v;
      if (type === 'dia' && n === 'sev') w.dataset.sev = v;
      if (type === 'circle' && n === 'cm') w.dataset.m = v;
      if (type === 'ivscale' && n === 'm') w.dataset.m = v;
      if (type === 'combine' && n === 'r') w.dataset.r = v;
      if (type === 'build' && n === 'q') { w.dataset.q = v; draw(w); const x = T.voicings(+w.dataset.root, v)[0]; x && C.strum(x.frets); return; }
      draw(w); return;
    }
    if (!a) return;
    const act = a.dataset.act;
    if (act === 'key') {
      if (type === 'scale' || type === 'intervals' || type === 'ivscale' || type === 'combine') w.dataset.root = a.dataset.v; else if (type === 'dia') w.dataset.key = a.dataset.v; else if (type === 'build') w.dataset.root = a.dataset.v;
      draw(w);
      if (type === 'scale') C.playScale(+w.dataset.root, w.dataset.id);
      if (type === 'ivscale') C.playScale(+w.dataset.root, w.dataset.m);
      if (type === 'build') { const x = T.voicings(+w.dataset.root, w.dataset.q)[0]; x && C.strum(x.frets); }
      return;
    }
    if (act === 'iv') { w.dataset.sel = a.dataset.i; draw(w); const I = IV[+a.dataset.i], r = +w.dataset.root; if (A.init()) { A.note(48 + r, 0, 1.4, 0.55); A.note(48 + r + I.s, 0.5, 1.6, 0.55); } return; }
    if (act === 'ivm' || act === 'ivh') { const I = IV[+w.dataset.sel], r = +w.dataset.root; if (A.init()) { const t = A.ctx.currentTime; A.note(48 + r, 0, 1.6, 0.55); A.note(48 + r + I.s, act === 'ivm' ? 0.6 : 0, 1.8, 0.55); } return; }
    if (act === 'cb' || act === 'cr') { const R = RECIPES[+w.dataset.r]; C.playScale(+w.dataset.root, act === 'cb' ? R.base : R.res); return; }
    if (act === 'n') { if (A.init()) A.note(48 + T.mod(+a.dataset.pc), 0, 1.6, 0.55); }
    if (act === 'ps') C.playScale(+w.dataset.root, type === 'ivscale' ? w.dataset.m : w.dataset.id);
    if (act === 'pm') C.playScale(0, a.dataset.id);
    if (act === 'pb') { const x = T.voicings(+w.dataset.root, w.dataset.q)[0]; x && C.strum(x.frets); }
    if (act === 'dc' || act === 'pall') {
      const mode = w.dataset.mode, key = +w.dataset.key, ch = T.diatonic(key, mode, w.dataset.sev === '1');
      if (act === 'dc') { w.dataset.sel = a.dataset.i; draw(w); const x = ch[+a.dataset.i], v = T.voicings(x.root, x.q)[0]; v && C.strum(v.frets); }
      else {
        if (A.running) { A.stop(); return; }
        A.run(ch.concat([ch[0]]).map((x, i) => ({ beats: 1, play: t => { const v = T.voicings(x.root, x.q)[0]; v && A.chord(v.frets, t); }, ui: () => { U.$$('.pc', w).forEach((n, j) => n.classList.toggle('act', j === i)); } })), 92);
      }
    }
  }
})(self.G = self.G || {});
