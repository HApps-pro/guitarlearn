/* v-acordes.js · biblioteca de acordes y acordes por tonalidad */
(function (G) {
  'use strict';
  const T = G.T, S = G.S, A = G.A, U = G.U, C = G.C, esc = S.esc;
  const lib = { root: 0, q: 'M', vi: 0 };
  const QUAL = [['M', 'Mayor'], ['m', 'Menor'], ['7', '7'], ['m7', 'm7'], ['M7', 'maj7'], ['dim', 'dim'], ['m7b5', 'm7b5'], ['dim7', 'dim7'], ['sus4', 'sus4'], ['sus2', 'sus2'], ['aug', 'aug'], ['6', '6'], ['add9', 'add9'], ['5', 'power 5'], ['m6', 'm6'], ['9', '9'], ['M9', 'maj9'], ['m9', 'm9'], ['7sus4', '7sus4'], ['madd9', 'm(add9)'], ['7#9', '7♯9']];
  let dia = { sev: false, sel: 0 };

  U.view('acordes', 'Acordes', (el, p) => {
    const tab = ['tonalidad', 'cuando'].includes(p[0]) ? p[0] : 'biblioteca';
    const head = C.head('Acordes', 'Cómo se tocan, qué notas tienen y cuándo usarlos') +
      U.seg('tab', [{ v: 'biblioteca', t: 'Biblioteca', i: 'chord' }, { v: 'tonalidad', t: 'Por tonalidad', i: 'list' }, { v: 'cuando', t: 'Cuándo usarlos', i: 'bulb' }], tab);
    el.innerHTML = head + '<div id="body" style="margin-top:14px"></div>';
    const body = U.$('#body', el);
    const draw = tab === 'tonalidad' ? drawKey : tab === 'cuando' ? drawWhen : drawLib;
    body._off = () => A.stop();
    draw(body);
    el.addEventListener('click', e => {
      const sb = e.target.closest('[data-seg="tab"] button');
      if (sb) { U.go('/acordes' + (sb.dataset.v === 'biblioteca' ? '' : '/' + sb.dataset.v)); return; }
      body._click && body._click(e);
    });
    return () => body._off && body._off();
  });

  /* ---------- biblioteca ---------- */
  function drawLib(body) {
    const render = () => {
      const { root, q } = lib, V = T.voicings(root, q), info = G.QINFO[q], tones = T.chordTones(root, q), name = T.chordName(root, q);
      if (lib.vi >= V.length) lib.vi = 0;
      const v = V[lib.vi];
      body.innerHTML = `
        <div class="card">
          <div class="fld" style="margin-top:0"><label>Nota raíz</label>${U.keyPicker(root, 'M', false)}</div>
          <div class="fld" style="margin-bottom:0"><label>Tipo de acorde</label>${U.seg('q', QUAL.map(x => ({ v: x[0], t: x[1] })), q)}</div>
        </div>
        <div class="card">
          <div class="row" style="justify-content:space-between;align-items:flex-start">
            <div><div class="bigchord">${esc(name)}</div><div class="nt" style="margin:0">${esc(T.noteName(root))} ${esc(T.Q[q].n.toLowerCase())} · ${esc(info.f)}</div></div>
            <div class="row"><button class="btn p" data-act="down">${S.icon('play')}Rasgueo</button><button class="btn" data-act="up">Arriba</button><button class="btn" data-act="arp">${S.icon('hand')}Arpegio</button></div>
          </div>
          ${C.notes(tones, true)}
          <div class="explain">
            <div class="ex"><b>Cómo suena</b>${esc(info.feel)}</div>
            <div class="ex"><b>Para qué sirve</b>${esc(info.use)}</div>
          </div>
        </div>
        <div class="card"><h3>Formas para tocarlo (${V.length})</h3>${C.legend()}
          <div class="voic">${V.map((x, i) => C.vcard(x, root, q, i === lib.vi, i)).join('')}</div>
          ${V.length === 0 ? '<p class="nt">Este acorde no tiene forma guardada para esta nota. Prueba con otra raíz.</p>' : ''}
          <p class="nt">Toca una forma para escucharla. Los números son los dedos (1 índice · 2 medio · 3 anular · 4 meñique). La barra es la cejilla. × = cuerda sin tocar · ○ = al aire.</p>
        </div>
        ${v && v.kind === 'cejilla' ? C.tip('Una forma de cejilla es **movible**: la misma figura sirve para otras notas si la deslizas por el mástil. Esta es la forma de ' + (v.label.includes('La') ? 'La' : 'Mi') + ': mueve el dedo índice al traste de la nota raíz.') : ''}`;
    };
    render();
    body._click = e => {
      const kb = e.target.closest('[data-act="key"]');
      if (kb) { lib.root = +kb.dataset.v; lib.vi = 0; render(); const v = T.voicings(lib.root, lib.q)[0]; v && C.strum(v.frets); return; }
      const sb = e.target.closest('[data-seg="q"] button');
      if (sb) { lib.q = sb.dataset.v; lib.vi = 0; render(); return; }
      const a = e.target.closest('[data-act]');
      if (!a) return;
      const V = T.voicings(lib.root, lib.q);
      if (a.dataset.act === 'vplay') { lib.vi = +a.dataset.i; render(); C.strum(V[lib.vi].frets); }
      if (a.dataset.act === 'down' || a.dataset.act === 'up') V[lib.vi] && C.strum(V[lib.vi].frets, a.dataset.act);
      if (a.dataset.act === 'arp' && V[lib.vi]) {
        const ms = T.voiceMidi(V[lib.vi].frets);
        if (A.init()) { const t0 = A.ctx.currentTime + 0.03; ms.forEach((m, i) => A.note(m, t0 + i * 0.22, 2.4, 0.5)); }
      }
    };
  }


  /* ---------- cuándo usarlos ---------- */
  const FAM = [
    { v: 'basic', t: 'Básicos', q: ['M', 'm', '5'] },
    { v: 'sus', t: 'Suspendidos', q: ['sus4', 'sus2', '7sus4'] },
    { v: 'sev', t: 'Séptimas', q: ['7', 'm7', 'M7', 'm7b5'] },
    { v: 'nov', t: 'Novenas y color', q: ['add9', 'madd9', '9', 'M9', 'm9', '7#9'] },
    { v: 'six', t: 'Sextas', q: ['6', 'm6'] },
    { v: 'paso', t: 'De paso', q: ['dim', 'dim7', 'aug'] }
  ];
  const wh = { fam: 'sus', key: 0 };
  function drawWhen(body) {
    const render = () => {
      const F = FAM.find(x => x.v === wh.fam);
      body.innerHTML = `<div class="tip" style="margin-top:0">${S.icon('bulb')}<p>Conocer la forma de un acorde no basta: lo importante es <b>cuándo ponerlo</b>. Cada tarjeta explica en qué situaciones usarlo y tiene una demostración “antes y después” para que oigas la diferencia.</p></div>
        <div class="card"><div class="fld" style="margin:0"><label>Tonalidad de las demostraciones</label>${U.keyPicker(wh.key, 'M', false)}</div>
          <div class="fld" style="margin:12px 0 0"><label>Tipo de acorde</label>${U.seg('fam', FAM.map(x => ({ v: x.v, t: x.t })), wh.fam)}</div></div>
        ${F.q.map(q => {
          const U2 = G.QUSE[q], I = G.QINFO[q], v = T.voicings(wh.key, q)[0], d = U2.demo;
          const nm = (tk, mode) => T.chordOf(tk, wh.key, mode).name;
          return `<div class="card" data-q="${q}"><div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:nowrap"><div style="min-width:0"><div class="bigchord" style="font-size:1.9rem">${esc(T.chordName(wh.key, q))}</div>
            <div class="nt" style="margin:0">${esc(T.Q[q].n)} · ${esc(I.f)}</div><span class="badge s" style="margin-top:6px">${esc(I.feel)}</span></div>
            ${v ? `<div style="width:92px;flex:none">${S.chord(v, wh.key, q, { label: T.chordName(wh.key, q) })}</div>` : ''}</div>
            <div class="explain"><div class="ex"><b>Cuándo usarlo</b><ul style="margin:4px 0 0;padding-left:18px">${U2.when.map(w => `<li style="margin:3px 0">${esc(w)}</li>`).join('')}</ul></div>
            ${d ? `<div class="ex"><b>Antes y después</b>
              <div class="nt" style="margin:0 0 4px">Sin él</div><div class="pbar" style="margin:4px 0">${d.plain.map(tk => `<span class="pc"><div class="n" style="font-size:1rem">${esc(nm(tk, d.mode))}</div></span>`).join('')}</div>
              <div class="nt" style="margin:6px 0 4px">Con ${esc(T.chordName(wh.key, q))}</div><div class="pbar" style="margin:4px 0">${d.rich.map(tk => `<span class="pc ${/sus|add|maj9|9|6|5|ø|°|\+|#9|7/.test(tk.replace(/^[b#]?[ivIV]+/, '')) ? 'fnS' : ''}"><div class="n" style="font-size:1rem">${esc(nm(tk, d.mode))}</div></span>`).join('')}</div>
              <p style="margin:6px 0 8px;font-size:.9rem">${esc(d.why)}</p>
              <div class="row"><button class="btn sm" data-act="dp" data-q="${q}" data-v="plain">${S.icon('play')}Escuchar sin él</button><button class="btn p sm" data-act="dp" data-q="${q}" data-v="rich">${S.icon('play')}Escuchar con él</button></div></div>` : `<div class="ex"><b>Escúchalo</b><button class="btn p sm" data-act="one" data-q="${q}">${S.icon('play')}${esc(T.chordName(wh.key, q))}</button></div>`}</div></div>`;
        }).join('')}`;
    };
    render();
    body._click = e => {
      const kb = e.target.closest('[data-act="key"]'); if (kb) { A.stop(); wh.key = +kb.dataset.v; render(); return; }
      const sb = e.target.closest('[data-seg="fam"] button'); if (sb) { A.stop(); wh.fam = sb.dataset.v; render(); return; }
      const a = e.target.closest('[data-act]'); if (!a) return;
      if (a.dataset.act === 'one') { const v = T.voicings(wh.key, a.dataset.q)[0]; v && C.strum(v.frets); return; }
      if (a.dataset.act === 'dp') {
        if (A.running) { A.stop(); return; }
        const d = G.QUSE[a.dataset.q].demo, list = d[a.dataset.v], card = a.closest('.card'), chips = U.$$('.pbar', card)[a.dataset.v === 'plain' ? 0 : 1];
        const steps = list.map((tk, i) => ({ beats: 2, play: t => { const c = T.chordOf(tk, wh.key, d.mode), v = T.voicings(c.root, c.q)[0]; if (v) { A.chord(v.frets, t, 'down', 0.48); A.chord(v.frets, t + 0.5 * 60 / 80, 'up', 0.3); A.chord(v.frets, t + 1 * 60 / 80, 'down', 0.4); } },
          ui: () => U.$$('.pc', chips).forEach((n, j) => n.classList.toggle('act', j === i)) }));
        A.run(steps, 80, { onStop: () => U.$$('.pc.act', body).forEach(n => n.classList.remove('act')) });
      }
    };
  }

  /* ---------- por tonalidad ---------- */
  function drawKey(body) {
    const render = () => {
      const key = U.st.key, mode = U.st.mode, ch = T.diatonic(key, mode, dia.sev), D = G.DEGTXT[mode];
      const sel = Math.min(dia.sel, 6), c = ch[sel], f = G.FN[c.fn];
      const V = T.voicings(c.root, c.q), v = V[0];
      body.innerHTML = `
        <div class="card">
          <div class="fld" style="margin-top:0"><label>Tonalidad</label>${U.keyPicker(key, mode)}</div>
          <div class="row">${U.seg('sev', [{ v: '0', t: 'Tríadas' }, { v: '1', t: 'Con séptima' }], dia.sev ? '1' : '0', 'sm')}
            <button class="btn sm" data-act="all">${S.icon('play')}Escuchar la escala de acordes</button></div>
          <p class="nt">Los 7 acordes de ${esc(U.keyName(key, mode))}. Cada uno tiene un <b>grado</b> (número romano) y una <b>función</b>: <span class="fnT"><b>tónica</b></span>, <span class="fnS"><b>subdominante</b></span> o <span class="fnD"><b>dominante</b></span>.</p>
          <div class="dia">${ch.map((x, i) => { const vv = T.voicings(x.root, x.q)[0]; return `<div class="dc ${i === sel ? 'on' : ''}"><div class="rm">${esc(T.prettyRoman(x.roman))}</div>${vv ? S.chord(vv, x.root, x.q, { label: T.chordName(x.root, x.q, x.sp) }) : ''}<div class="nm">${esc(T.chordName(x.root, x.q, x.sp))}</div><div class="fn fn${x.fn}">${G.FN[x.fn].n}</div><button class="pl" data-act="dc" data-i="${i}" aria-label="${esc(T.chordName(x.root, x.q, x.sp))}, grado ${esc(x.roman)}"></button></div>`; }).join('')}</div>
        </div>
        <div class="card">
          <div class="row" style="justify-content:space-between"><div><span class="badge">Grado ${esc(T.prettyRoman(c.roman))}</span> <span class="badge ${c.fn === 'D' ? 'd' : c.fn === 'S' ? 't' : ''}">${f.n}</span><div class="bigchord" style="margin-top:6px">${esc(T.chordName(c.root, c.q, c.sp))}</div></div>
            <div class="row"><button class="btn p" data-act="dplay">${S.icon('play')}Escuchar</button><button class="btn" data-act="tolib">Ver sus formas</button></div></div>
          ${C.notes(T.chordTones(c.root, c.q, c.sp), true)}
          <div class="explain">
            <div class="ex"><b>Función: ${f.n}</b>${esc(f.c)}</div>
            <div class="ex"><b>En esta tonalidad</b>${esc(D[sel])}</div>
            <div class="ex"><b>Tipo de acorde</b>${esc(G.QINFO[c.q].use)}</div>
          </div>
          ${v ? `<h4 style="margin:14px 0 4px">Forma sugerida</h4><div style="max-width:170px">${S.chord(v, c.root, c.q, { label: v.label })}</div><p class="nt">${esc(v.label)}</p>` : ''}
        </div>`;
    };
    render();
    body._click = e => {
      const kb = e.target.closest('[data-act="key"]');
      if (kb) { U.st.key = +kb.dataset.v; U.save('key'); render(); return; }
      const sb = e.target.closest('[data-seg] button');
      if (sb) {
        const n = sb.parentNode.dataset.seg;
        if (n === 'mode') { U.st.mode = sb.dataset.v; U.save('mode'); render(); }
        if (n === 'sev') { dia.sev = sb.dataset.v === '1'; render(); }
        return;
      }
      const a = e.target.closest('[data-act]');
      if (!a) return;
      const ch = T.diatonic(U.st.key, U.st.mode, dia.sev);
      if (a.dataset.act === 'dc') { dia.sel = +a.dataset.i; render(); const x = ch[dia.sel], v = T.voicings(x.root, x.q)[0]; v && C.strum(v.frets); }
      if (a.dataset.act === 'dplay') { const x = ch[dia.sel], v = T.voicings(x.root, x.q)[0]; v && C.strum(v.frets); }
      if (a.dataset.act === 'tolib') { const x = ch[dia.sel]; lib.root = x.root; lib.q = x.q; lib.vi = 0; U.go('/acordes'); }
      if (a.dataset.act === 'all') {
        if (A.running) { A.stop(); return; }
        const steps = ch.map((x, i) => ({
          beats: 1, play: t => { const v = T.voicings(x.root, x.q)[0]; v && A.chord(v.frets, t); },
          ui: () => { U.$$('.dc', body).forEach((d, j) => d.classList.toggle('on', j === i)); }
        }));
        A.run(steps.concat([{ beats: 1, play: t => { const x = ch[0], v = T.voicings(x.root, x.q)[0]; v && A.chord(v.frets, t); }, ui: () => U.$$('.dc', body).forEach((d, j) => d.classList.toggle('on', j === 0)) }]), 90, { onStop: () => { dia.sel = 0; } });
      }
    };
  }
})(self.G = self.G || {});
