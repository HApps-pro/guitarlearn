/* v-mas.js · menú «Más» y herramienta de transporte y cejilla */
(function (G) {
  'use strict';
  const T = G.T, S = G.S, A = G.A, U = G.U, C = G.C, esc = S.esc;

  /* ---------- Más ---------- */
  U.view('mas', 'Más', el => {
    const tile = (r, ic, t, d) => `<button class="tile" data-go="${r}"><span class="ti">${S.icon(ic)}</span><span><b>${t}</b><span>${d}</span></span></button>`;
    el.innerHTML = C.head('Más', 'Todo lo demás para aprender y practicar') + `<div class="hub">
      ${tile('ruta', 'route', 'Ruta de aprendizaje', 'Un camino ordenado, de cero a tus primeros solos')}
      ${tile('teoria', 'book', 'Teoría', G.LESSONS.length + ' lecciones: intervalos, escalas, grados, círculo de quintas')}
      ${tile('practica', 'target', 'Práctica', 'Ejercicios de repaso, metrónomo y cuerdas de referencia')}
      ${tile('cejilla', 'capo', 'Transportar y cejilla', 'Cambia de tono y descubre dónde poner la cejilla')}
      ${tile('prog/cuaderno', 'note', 'Mi cuaderno', 'Tus escalas y progresiones por tonalidad')}
    </div><div class="row" style="margin-top:14px"><button class="btn" data-set>${S.icon('gear')}Ajustes y sonido</button></div>`;
    el.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) U.go('/' + b.dataset.go); if (e.target.closest('[data-set]')) U.settings(); });
  });

  /* ---------- lectura de acordes escritos ---------- */
  const SP = { do: 0, re: 2, mi: 4, fa: 5, sol: 7, la: 9, si: 11 }, EN = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  const SUF = { '': 'M', m: 'm', min: 'm', '-': 'm', '7': '7', m7: 'm7', maj7: 'M7', M7: 'M7', '△': 'M7', sus: 'sus4', sus4: 'sus4', sus2: 'sus2', dim: 'dim', '°': 'dim', dim7: 'dim7', '°7': 'dim7', aug: 'aug', '+': 'aug', '6': '6', m6: 'm6', '9': '9', maj9: 'M9', m9: 'm9', add9: 'add9', '7sus4': '7sus4', '5': '5', ø: 'm7b5', m7b5: 'm7b5' };
  function parse(tok) {
    let m = tok.match(/^(sol|si|do|re|mi|fa|la)([#b♯♭]?)(.*)$/i), spanish = true;
    if (!m) { m = tok.match(/^([a-g])([#b♯♭]?)(.*)$/i); spanish = false; }
    if (!m) return null;
    const raw = m[1], key = raw.toLowerCase();
    let pc = spanish ? SP[key] : EN[key];
    pc += m[2] === '#' || m[2] === '♯' ? 1 : m[2] ? -1 : 0;
    let q = SUF[m[3]];
    /* estilo cancionero: nota en minúscula = menor (la = La menor, la7 = La menor séptima) */
    if (spanish && raw === raw.toLowerCase()) { if (m[3] === '') q = 'm'; else if (m[3] === '7') q = 'm7'; }
    if (q == null) return null;
    return { root: T.mod(pc), q };
  }
  const read = txt => txt.split(/[\s,|–—]+/).filter(x => x && x !== '-').map(parse);

  const EJ = [['DO SOL la FA', 'Do · Sol · la · Fa'], ['la FA DO SOL', 'la · Fa · Do · Sol'], ['mi SI7 mi la mi SI7 mi', 'mi menor clásica'], ['SOL DO RE', 'Sol · Do · Re'], ['Re La Sim Sol', 'Re · La · Sim · Sol']];
  const S0 = { txt: 'DO SOL la FA', shift: 0 };

  U.view('cejilla', 'Transportar y cejilla', el => {
    const render = () => {
      const list = read(S0.txt), bad = list.some(x => !x), ch = list.filter(Boolean);
      const sh = ch.map(c => ({ root: T.mod(c.root + S0.shift), q: c.q }));
      const nm = c => T.chordName(c.root, c.q);
      /* estudio de cejilla: formas que saldrían con la cejilla en el traste n */
      const opts = [];
      for (let cp = 0; cp <= 7; cp++) {
        const shapes = sh.map(c => { const r = T.mod(c.root - cp), V = T.voicings(r, c.q); return { c: { root: r, q: c.q }, v: V.find(x => x.kind === 'abierta') || V[0], open: V.some(x => x.kind === 'abierta') }; });
        if (shapes.some(x => !x.v)) continue;
        const open = shapes.filter(x => x.open).length;
        opts.push({ cp, shapes, open, score: open * 10 - cp * 0.4 - shapes.filter(x => !x.open).length * 3 });
      }
      opts.sort((a, b) => b.score - a.score);
      const best = opts.slice(0, 3);
      el.innerHTML = C.head('Transportar y cejilla', 'Cambia la canción a tu voz y toca con las formas más fáciles') +
        `<div class="card"><div class="fld" style="margin:0"><label>Acordes de la canción (en el tono original)</label>
          <input class="inp" id="cj" value="${esc(S0.txt)}" aria-label="Acordes" autocapitalize="off" spellcheck="false">
          <p class="nt">Escríbelos separados por espacios. Mayúsculas = mayor, minúsculas = menor (DO · la · SOL7) o usa letras (C · Am · G7).</p>
          <div class="row" style="margin-top:8px">${EJ.map((x, i) => `<button class="btn sm" data-ej="${i}">${esc(x[1])}</button>`).join('')}</div>
          ${bad ? `<div class="fb bad" style="margin-top:10px">No entendí alguno de los acordes. Revisa que estén bien escritos.</div>` : ''}</div></div>
        ${ch.length ? `<div class="card"><h3>${S.icon('updown')} Transportar</h3>
          <div class="row" style="justify-content:center;gap:14px;margin:6px 0"><button class="ib" data-act="sd" aria-label="Bajar medio tono">${S.icon('minus')}</button><div style="text-align:center"><div class="bigchord" style="font-size:2rem">${S0.shift > 0 ? '+' : ''}${S0.shift}</div><div class="nt" style="margin:0">semitonos</div></div><button class="ib" data-act="su" aria-label="Subir medio tono">${S.icon('plus')}</button></div>
          <p class="nt" style="text-align:center;margin:0 0 10px">${S0.shift === 0 ? 'Tono original' : S0.shift > 0 ? 'Más agudo (para voces agudas)' : 'Más grave (para voces graves)'}</p>
          <div class="pbar" style="justify-content:center">${sh.map(c => `<span class="pc"><div class="n">${esc(nm(c))}</div></span>`).join('')}</div>
          <div class="row" style="justify-content:center"><button class="btn p sm" data-act="ps">${S.icon('play')}Escuchar ${S0.shift ? 'transportada' : 'la progresión'}</button></div>
          <p class="nt" style="margin-top:8px">Si estás cantando y la canción te queda alta o baja, mueve de medio en medio tono hasta que sea cómoda. Luego mira abajo dónde poner la cejilla para tocar con acordes fáciles.</p></div>
        <div class="card"><h3>${S.icon('capo')} Dónde poner la cejilla</h3>
          <p class="nt" style="margin:0 0 10px">La cejilla sube todo el sonido sin cambiar las formas. Estas son las mejores opciones para sonar en <b>${esc(sh.map(nm).join(' – '))}</b>:</p>
          <div class="mini">${best.map((o, i) => `<div class="cap ${i === 0 ? 'best' : ''}"><div class="row" style="justify-content:space-between"><b>${o.cp ? 'Cejilla en el traste ' + o.cp : 'Sin cejilla'}</b>${i === 0 ? '<span class="badge t">Recomendada</span>' : ''}</div>
            <p class="nt" style="margin:4px 0 8px">Tocas: <b>${esc(o.shapes.map(x => nm(x.c)).join(' – '))}</b>${o.open === o.shapes.length ? ' · todos abiertos' : ' · ' + (o.shapes.length - o.open) + ' con cejilla de mano'}</p>
            <div class="row" style="gap:4px;flex-wrap:nowrap;overflow-x:auto">${o.shapes.slice(0, 4).map(x => `<div style="width:64px;flex:none">${S.chord(x.v, x.c.root, x.c.q, { label: nm(x.c) })}<div class="nt" style="text-align:center;margin:0">${esc(nm(x.c))}</div></div>`).join('')}</div>
            <button class="btn sm" style="margin-top:8px" data-act="pc" data-i="${i}">${S.icon('play')}Escuchar con cejilla</button></div>`).join('')}</div></div>` : ''}
        ${C.tip('Truco: casi siempre las formas más fáciles son las de Do, Sol, Re, La, Mi (mayores) y la, mi, re (menores). Si la canción está en un tono difícil (como Si♭ o Mi♭), la cejilla la lleva a esas formas sin cambiar tus dedos.')}`;
      U.$('#cj', el) && U.$('#cj', el).addEventListener('input', e => { S0.txt = e.target.value; clearTimeout(rt); rt = setTimeout(() => { render(); const i = U.$('#cj', el); i && (i.focus(), i.setSelectionRange(i.value.length, i.value.length)); }, 500); });
      el._opts = best; el._sh = sh;
    };
    let rt = 0;
    render();
    el.addEventListener('click', e => {
      const ej = e.target.closest('[data-ej]'); if (ej) { S0.txt = EJ[+ej.dataset.ej][0]; S0.shift = 0; render(); return; }
      const a = e.target.closest('[data-act]'); if (!a) return;
      const k = a.dataset.act;
      if (k === 'sd' || k === 'su') { A.stop(); S0.shift = Math.max(-11, Math.min(11, S0.shift + (k === 'su' ? 1 : -1))); render(); }
      const play = (list, cp) => {
        if (A.running) { A.stop(); return; }
        const chips = U.$$('.pbar .pc', el);
        A.run(list.map((c, i) => ({ beats: 2, play: t => { const V = T.voicings(c.root, c.q), v = (V.find(x => x.kind === 'abierta') || V[0]); if (v) { const fr = v.frets.map(f => f < 0 ? f : f + (cp || 0)); A.chord(fr, t, 'down', 0.48); A.chord(fr, t + 0.4, 'up', 0.3); } }, ui: () => { if (!cp) chips.forEach((n, j) => n.classList.toggle('act', j === i)); } })), 80, { onStop: () => chips.forEach(n => n.classList.remove('act')) });
      };
      if (k === 'ps') play(el._sh, 0);
      if (k === 'pc') { const o = el._opts[+a.dataset.i]; play(o.shapes.map(x => x.c), o.cp); }
    });
    return () => { clearTimeout(rt); A.stop(); };
  });
})(self.G = self.G || {});
