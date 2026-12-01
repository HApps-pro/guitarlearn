/* common.js · piezas compartidas entre pantallas */
(function (G) {
  'use strict';
  const T = G.T, S = G.S, A = G.A, U = G.U, esc = S.esc;
  const C = G.C = {};

  /* texto con **negrita** (el contenido es propio, se escapa igualmente) */
  C.md = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  C.tip = t => `<div class="tip">${S.icon('bulb')}<p>${C.md(t)}</p></div>`;
  C.head = (t, sub) => `<div class="pagehead"><h1>${esc(t)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</div>`;
  C.lvl = n => `<span class="lvl" title="Nivel ${n}" aria-label="Nivel ${n} de 4">${[1, 2, 3, 4].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;
  C.fnCls = f => 'fn' + f;

  /* fila de notas del acorde / escala con grados */
  C.notes = (list, withDeg) => `<div class="notes">${list.map((n, i) => `<div class="nn ${i === 0 ? 'r' : ''}"><i>${withDeg ? esc(n.label) : i + 1}</i><b>${esc(n.name)}</b></div>`).join('')}</div>`;

  /* sonido */
  C.strum = (frets, dir) => { if (A.init()) A.chord(frets, 0, dir || 'down'); };
  C.playSeq = (pcsMidi) => { if (!A.init()) return; const t0 = A.ctx.currentTime + 0.05; pcsMidi.forEach((m, i) => A.note(m, t0 + i * 0.28, 1.4, 0.5)); };
  /* una nota cualquiera de la escala, cerca de la zona media (para escuchar la escala) */
  C.scaleMidis = (root, pcs, octaves) => {
    let m = 48 + T.mod(root - 0); if (m > 54) m -= 12;
    const out = [m]; let cur = m;
    const seq = [];
    for (let o = 0; o < (octaves || 1) + 0; o++) pcs.forEach(p => { seq.push(p); });
    let i = 0;
    const base = pcs.slice();
    while (out.length < base.length + 1) {
      const nextPc = base[(out.length) % base.length];
      let n = cur + 1; while (T.mod(n) !== nextPc) n++;
      out.push(n); cur = n;
    }
    return out;
  };
  C.playScale = (root, id) => {
    const sc = T.scale(root, id);
    C.playSeq(C.scaleMidis(root, sc.pcs));
  };

  /* un voicing como tarjeta */
  C.vcard = (v, root, q, on, idx, extra) => `<div class="vc ${on ? 'on' : ''}" data-i="${idx}">${S.chord(v, root, q, { label: v.label })}<div class="lb">${esc(v.label)}${extra || ''}</div><button class="pl" data-act="vplay" data-i="${idx}" aria-label="Escuchar: ${esc(v.label)}"></button></div>`;
  C.legend = () => `<div class="legend"><span><i class="r"></i>Raíz</span><span><i class="t"></i>Tercera</span><span><i class="f"></i>Quinta</span><span><i class="s"></i>Séptima / otra</span></div>`;
  C.voice = (root, q) => T.voicings(root, q);

  /* marcar lección como vista */
  C.done = id => { if (!U.st.done[id]) { U.st.done[id] = 1; U.save('done'); } };
})(self.G = self.G || {});
