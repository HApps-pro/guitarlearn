/* v-practica.js · ejercicios, metrónomo y cuerdas de referencia */
(function (G) {
  'use strict';
  const T = G.T, S = G.S, A = G.A, U = G.U, C = G.C, esc = S.esc;
  const rnd = n => Math.floor(Math.random() * n);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuffle(a).slice(0, n);
  const MODES = [{ v: 'notas', t: 'Notas', i: 'neck' }, { v: 'grados', t: 'Grados', i: 'list' }, { v: 'oido', t: 'Oído', i: 'ear' }, { v: 'funcion', t: 'Funciones', i: 'target' }, { v: 'intervalos', t: 'Intervalos', i: 'updown' }, { v: 'usos', t: 'Cuándo usar', i: 'bulb' }, { v: 'herram', t: 'Metrónomo', i: 'metro' }];
  let mode = 'notas', cur = null, answered = false, bpm = 80, beats = 4, ticking = false;

  /* ---------- generadores de preguntas ---------- */
  const options = (right, pool, n) => shuffle([right].concat(pick(pool.filter(x => x !== right), n - 1))).map(t => ({ t, ok: t === right }));
  const GEN = {
    notas() {
      const s = rnd(6), f = rnd(13), pc = T.pcAt(s, f), name = T.noteName(pc, 'sharp');
      const pool = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(x => T.noteName(x, 'sharp'));
      return { q: '¿Qué nota es la marcada?', vis: `<div class="neckwrap">${S.neck([{ s, f, cls: 'r' }], { from: 0, to: 12, names: true })}</div>`, opts: options(name, pool, 4),
        why: `Cuerda ${6 - s}ª (${T.STR_NAMES[s]}) en el traste ${f === 0 ? 'al aire' : f} = ${name}.`, play: () => A.note(T.midiAt(s, f), 0, 1.6, 0.55) };
    },
    grados() {
      const key = rnd(12), minor = Math.random() < 0.3, md = minor ? 'm' : 'M', ch = T.diatonic(key, md, false);
      const x = ch[[0, 1, 2, 3, 4, 5, 6][rnd(7)]], kn = U.keyName(key, md);
      const nm = c => T.chordName(c.root, c.q, c.sp);
      if (Math.random() < 0.5) return { q: `En ${kn}, ¿qué acorde es el ${T.prettyRoman(x.roman)}?`, opts: options(nm(x), ch.map(nm), 4), why: `En ${kn} el grado ${T.prettyRoman(x.roman)} es ${nm(x)}.`, play: () => { const v = T.voicings(x.root, x.q)[0]; v && A.chord(v.frets, 0); } };
      return { q: `En ${kn}, ¿qué grado es ${nm(x)}?`, opts: options(T.prettyRoman(x.roman), ch.map(c => T.prettyRoman(c.roman)), 4), why: `${nm(x)} es el grado ${T.prettyRoman(x.roman)} de ${kn}.`, play: () => { const v = T.voicings(x.root, x.q)[0]; v && A.chord(v.frets, 0); } };
    },
    oido() {
      const root = rnd(12), q = ['M', 'm', '7', 'dim'][rnd(4)], names = { M: 'Mayor', m: 'Menor', '7': 'Séptima (7)', dim: 'Disminuido' };
      const v = T.voicings(root, q)[0];
      return { q: 'Escucha el acorde. ¿Qué tipo es?', vis: '', opts: options(names[q], Object.values(names), 4), auto: true,
        why: `Era ${T.chordName(root, q)}: ${G.QINFO[q].feel.toLowerCase()}.`, play: () => v && A.chord(v.frets, 0) };
    },
    intervalos() {
      const IVN = ['unísono', '2ª menor', '2ª mayor', '3ª menor', '3ª mayor', '4ª justa', 'tritono', '5ª justa', '6ª menor', '6ª mayor', '7ª menor', '7ª mayor', 'octava'];
      const root = rnd(12), s = 1 + rnd(12), top = T.mod(root + s);
      return { q: `¿Qué intervalo hay entre ${T.noteName(root, 'sharp')} y ${T.noteName(top, 'sharp')} (subiendo)?`, opts: options(IVN[s], IVN.slice(1), 4),
        why: `De ${T.noteName(root, 'sharp')} a ${T.noteName(top, 'sharp')} hay ${s} semitonos: ${IVN[s]}.`, play: () => { A.note(48 + root, 0, 1.4, 0.55); A.note(48 + root + s, 0.5, 1.6, 0.55); } };
    },
    usos() {
      const keys = Object.keys(G.QUSE).filter(k => G.QUSE[k].demo), k = keys[rnd(keys.length)], right = G.QUSE[k].when[0];
      const pool = keys.filter(x => x !== k).map(x => G.QUSE[x].when[0]);
      return { q: `¿Cuándo usarías un acorde ${T.chordName(0, k)} (${T.Q[k].n.toLowerCase()})?`, opts: options(right, pool, 3), why: G.QUSE[k].demo.why };
    },
    funcion() {
      const M = [['I', 'T'], ['vi', 'T'], ['ii', 'S'], ['IV', 'S'], ['V', 'D'], ['vii°', 'D']], m = [['i', 'T'], ['iv', 'S'], ['ii°', 'S'], ['VII', 'D']];
      const minor = Math.random() < 0.3, it = (minor ? m : M)[rnd((minor ? m : M).length)];
      const names = { T: 'Tónica', S: 'Subdominante', D: 'Dominante' };
      return { q: `En una tonalidad ${minor ? 'menor' : 'mayor'}, ¿qué función tiene el ${it[0]}?`, opts: options(names[it[1]], Object.values(names), 3),
        why: `${names[it[1]]}: ${G.FN[it[1]].c}` };
    }
  };

  U.view('practica', 'Práctica', (el, p) => {
    if (p && MODES.some(m => m.v === p[0])) { mode = p[0]; cur = null; }
    const body = () => {
      el.innerHTML = C.head('Práctica', 'Ejercicios cortos para fijar lo aprendido') + U.seg('mode', MODES, mode) + '<div id="body" style="margin-top:14px"></div>';
      mode === 'herram' ? tools(U.$('#body', el)) : quiz(U.$('#body', el));
    };
    body();
    el.addEventListener('click', e => {
      const sb = e.target.closest('[data-seg="mode"] button');
      if (sb) { if (ticking) { A.stop(); ticking = false; } mode = sb.dataset.v; cur = null; body(); return; }
      el._click && el._click(e);
    });
    return () => { ticking = false; };
  });

  /* ---------- ejercicios ---------- */
  function quiz(box) {
    const el = box.closest('#view'), s = U.st.stats;
    const draw = () => {
      if (!cur) { cur = GEN[mode](); answered = false; }
      box.innerHTML = `<div class="card quiz">
        <div class="row" style="justify-content:space-between"><span class="badge">${S.icon('flame')}Racha ${s.streak}</span><span class="nt" style="margin:0">${s.tot ? Math.round(100 * s.ok / s.tot) + '% de aciertos · ' : ''}mejor racha ${s.best}</span></div>
        <div class="q">${esc(cur.q)}</div>${cur.vis || ''}
        ${cur.play ? `<div class="row" style="margin:6px 0 12px"><button class="btn sm" data-act="rep">${S.icon('vol')}${mode === 'oido' ? 'Escuchar otra vez' : 'Escuchar'}</button></div>` : ''}
        <div class="opts" role="group" aria-label="Respuestas">${cur.opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o.t)}</button>`).join('')}</div>
        <div id="fb" aria-live="polite"></div></div>`;
      if (cur.auto && !answered) setTimeout(() => cur && cur.play && cur.play(), 150);
    };
    draw();
    el._click = e => {
      const rep = e.target.closest('[data-act="rep"]'); if (rep) { cur.play && cur.play(); return; }
      const nx = e.target.closest('[data-act="next"]'); if (nx) { cur = null; draw(); return; }
      const o = e.target.closest('.opt'); if (!o || answered) return;
      answered = true;
      const ok = cur.opts[+o.dataset.i].ok;
      s.tot++; if (ok) { s.ok++; s.streak++; s.best = Math.max(s.best, s.streak); } else s.streak = 0;
      U.save('stats');
      U.$$('.opt', box).forEach((b, i) => { b.disabled = true; if (cur.opts[i].ok) b.classList.add('ok'); else if (b === o) b.classList.add('bad'); });
      U.$('#fb', box).innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}"><b>${ok ? '¡Correcto!' : 'Casi.'}</b> ${esc(cur.why)}</div><div class="row" style="margin-top:12px;justify-content:flex-end"><button class="btn p" data-act="next">Siguiente${S.icon('next')}</button></div>`;
      if (mode === 'notas' && cur.play) cur.play();
    };
  }

  /* ---------- metrónomo y cuerdas de referencia ---------- */
  function tools(box) {
    const el = box.closest('#view');
    box.innerHTML = `
      <div class="card"><h3>${S.icon('metro')} Metrónomo</h3>
        <div class="row" style="justify-content:center;gap:14px;margin:8px 0"><button class="ib" data-act="bm" aria-label="Bajar tempo">${S.icon('minus')}</button><div style="text-align:center"><div class="bigchord" id="bpmv" style="font-size:2.6rem">${bpm}</div><div class="nt" style="margin:0">pulsos por minuto</div></div><button class="ib" data-act="bp" aria-label="Subir tempo">${S.icon('plus')}</button></div>
        <input type="range" id="bpmr" min="40" max="200" step="1" value="${bpm}" aria-label="Tempo">
        <div class="row" style="justify-content:center;margin:12px 0" id="dots">${Array.from({ length: beats }, (_, i) => `<span class="pc" style="min-width:0;width:34px;height:34px;padding:0;border-radius:50%" data-d="${i}"></span>`).join('')}</div>
        <div class="row" style="justify-content:center">${U.seg('bt', [2, 3, 4, 6].map(x => ({ v: x, t: x + ' tiempos' })), beats, 'sm')}<button class="btn p" data-act="mt">${S.icon(ticking ? 'stop' : 'play')}${ticking ? 'Detener' : 'Iniciar'}</button></div>
      </div>
      <div class="card"><h3>${S.icon('note')} Cuerdas al aire (referencia de afinación)</h3>
        <p class="nt" style="margin:0 0 10px">Toca cada botón y afina tu guitarra de oído hasta que suene igual. Orden: de la 6ª (más grave) a la 1ª.</p>
        <div class="row">${[0, 1, 2, 3, 4, 5].map(i => `<button class="btn" data-act="str" data-i="${i}">${6 - i}ª · ${T.STR_NAMES[i]}</button>`).join('')}</div>
        <p class="nt">Afinación estándar: Mi – La – Re – Sol – Si – Mi (E A D G B E).</p>
      </div>`;
    const dots = () => U.$$('[data-d]', box);
    const start = () => {
      if (!A.metro(bpm, beats, i => dots().forEach((d, j) => d.classList.toggle('act', j === i)))) { U.toast('Tu navegador no permite audio', 'err'); return; }
      ticking = true;
    };
    el._click = e => {
      const sb = e.target.closest('[data-seg="bt"] button');
      if (sb) { beats = +sb.dataset.v; const was = ticking; A.stop(); ticking = false; tools(box); if (was) { start(); tools(box); } return; }
      const a = e.target.closest('[data-act]'); if (!a) return;
      const k = a.dataset.act;
      if (k === 'bm' || k === 'bp') { bpm = Math.max(40, Math.min(200, bpm + (k === 'bp' ? 4 : -4))); U.$('#bpmv', box).textContent = bpm; U.$('#bpmr', box).value = bpm; if (ticking) { start(); } }
      if (k === 'mt') { if (ticking) { A.stop(); ticking = false; } else start(); tools(box); }
      if (k === 'str') { A.tone(T.OPEN[+a.dataset.i]); }
    };
    U.$('#bpmr', box).addEventListener('input', e => { bpm = +e.target.value; U.$('#bpmv', box).textContent = bpm; if (ticking) start(); });
  }
})(self.G = self.G || {});
