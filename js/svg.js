/* svg.js · dibujo: diagramas de acorde, mástil horizontal, círculo de quintas e íconos */
(function (G) {
  'use strict';
  const T = G.T, S = G.S = {};
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  S.esc = esc;
  S.icon = (n, cls) => `<svg class="ic ${cls || ''}" aria-hidden="true"><use href="#i-${n}"/></svg>`;

  /* ---------- diagrama de acorde vertical ---------- */
  /* v: {frets, fingers, barre}; root/q para colorear; opt.mini */
  S.chord = (v, root, q, opt) => {
    opt = opt || {};
    const W = 124, H = 150, x0 = 24, sp = 16, y0 = 34, fh = 21, NF = 5;
    const used = v.frets.filter(f => f > 0);
    const hi = used.length ? Math.max(...used) : 1;
    const base = hi <= NF ? 1 : Math.min(...used);
    const roles = root != null ? T.roles(v.frets, root, q) : [];
    let s = `<svg class="cd" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opt.label || 'Diagrama de acorde')}">`;
    for (let i = 0; i < 6; i++) s += `<line class="cs" x1="${x0 + i * sp}" y1="${y0}" x2="${x0 + i * sp}" y2="${y0 + NF * fh}"/>`;
    for (let j = 0; j <= NF; j++) s += `<line class="${j === 0 && base === 1 ? 'cnut' : 'cf'}" x1="${x0}" y1="${y0 + j * fh}" x2="${x0 + 5 * sp}" y2="${y0 + j * fh}"/>`;
    if (base > 1) s += `<text class="cb" x="${x0 - 8}" y="${y0 + fh / 2 + 4}" text-anchor="end">${base}</text>`;
    if (v.barre && v.barre.fret >= base) {
      const y = y0 + (v.barre.fret - base) * fh + fh / 2;
      s += `<rect class="cbar" x="${x0 + v.barre.from * sp - 7}" y="${y - 7}" width="${(v.barre.to - v.barre.from) * sp + 14}" height="14" rx="7"/>`;
    }
    v.frets.forEach((f, i) => {
      const x = x0 + i * sp;
      if (f < 0) s += `<text class="cx" x="${x}" y="${y0 - 9}" text-anchor="middle">×</text>`;
      else if (f === 0) s += `<circle class="co" cx="${x}" cy="${y0 - 12}" r="4.2"/>`;
      else {
        const y = y0 + (f - base) * fh + fh / 2, r = roles[i] || 's', fg = v.fingers && v.fingers[i];
        s += `<g class="cdot ${r}"><circle cx="${x}" cy="${y}" r="7.4"/>${fg ? `<text x="${x}" y="${y + 3.6}" text-anchor="middle">${fg}</text>` : ''}</g>`;
      }
    });
    return s + '</svg>';
  };

  /* ---------- mástil horizontal ---------- */
  /* notes: [{s,f,cls,label}] ; opt: from,to */
  S.neck = (notes, opt) => {
    opt = opt || {};
    const from = opt.from || 0, to = opt.to == null ? 15 : opt.to, open = from === 0;
    const fw = 50, sh = 26, x0 = open ? 66 : 18, y0 = 22, nf = to - from + (open ? 0 : 1);
    const W = x0 + nf * fw + 16, H = y0 + 5 * sh + 38;
    const fx = f => f === 0 ? x0 - 24 : x0 + (f - (open ? 1 : from) + 0.5) * fw;
    const sy = s => y0 + (5 - s) * sh;                         /* 6ª cuerda abajo, 1ª arriba */
    let o = `<svg class="neck" viewBox="0 0 ${W} ${H}" style="min-width:${Math.max(420, W * 0.62)}px" role="img" aria-label="${esc(opt.label || 'Mástil de guitarra')}">`;
    const inlays = [3, 5, 7, 9, 12, 15];
    for (let f = open ? 1 : from; f <= to; f++) {
      const cx = fx(f), mid = y0 + 2.5 * sh;
      if (inlays.includes(f)) o += f === 12 ? `<circle class="inl" cx="${cx}" cy="${mid - sh}" r="4.5"/><circle class="inl" cx="${cx}" cy="${mid + sh}" r="4.5"/>` : `<circle class="inl" cx="${cx}" cy="${mid}" r="4.5"/>`;
      o += `<text class="nfn" x="${cx}" y="${y0 + 5 * sh + 28}" text-anchor="middle">${f}</text>`;
    }
    for (let i = 0; i <= nf; i++) {
      const x = x0 + i * fw;
      o += `<line class="${open && i === 0 ? 'nnut' : 'nfr'}" x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + 5 * sh}"/>`;
    }
    (opt.bands || []).forEach(bd => {
      const base = open ? 1 : from, a = Math.max(bd.a, open ? 0 : from), b = Math.min(bd.b, to);
      if (b < a) return;
      const l = a <= 0 ? x0 - 30 : x0 + (a - base) * fw + 2, r = x0 + (b - base + 1) * fw - 2;
      o += `<rect class="band b${bd.n}" x="${l}" y="${y0 - 6}" width="${r - l}" height="${5 * sh + 12}" rx="12"/>`;
      o += `<g class="bl-chip" transform="translate(${((l + r) / 2).toFixed(1)} ${y0 + 5 * sh + 14})"><circle class="band b${bd.n}" style="fill-opacity:1" r="8"/><text y="3.5" text-anchor="middle" style="fill:#10162e">${bd.n}</text></g>`;
    });
    for (let s = 0; s < 6; s++) o += `<line class="nst" style="stroke-width:${(0.8 + (5 - s) * -0.0 + (6 - s) * 0.22).toFixed(2)}" x1="${x0}" y1="${sy(s)}" x2="${x0 + nf * fw}" y2="${sy(s)}"/>`;
    if (opt.names) for (let s = 0; s < 6; s++) o += `<text class="nsn" x="6" y="${sy(s) + 4}">${T.STR_NAMES[s]}</text>`;
    notes.forEach(n => {
      if (n.f < from || n.f > to || (n.f === 0 && !open)) return;
      o += `<g class="nd ${n.cls || ''}" data-s="${n.s}" data-f="${n.f}"><circle cx="${fx(n.f)}" cy="${sy(n.s)}" r="10.4"/>${n.label != null ? `<text x="${fx(n.f)}" y="${sy(n.s) + 3.6}" text-anchor="middle">${esc(n.label)}</text>` : ''}</g>`;
    });
    return o + '</svg>';
  };

  /* ---------- tablatura ----------
     cols: [{n:[{s,f,t}], bar:true?}] (s = 0 grave … 5 aguda; t = técnica opcional: h p / b v) ; una columna por golpe */
  S.tab = (cols, opt) => {
    opt = opt || {};
    const NAME = ['E', 'A', 'D', 'G', 'B', 'e'], W = 4;
    let rows = [];
    for (let r = 5; r >= 0; r--) {
      let o = `<span class="dm">${NAME[r]}|</span>`;
      cols.forEach((c, i) => {
        if (c.bar) o += '<span class="dm">|</span>';
        const hit = (c.n || []).find(x => x.s === r);
        const txt = hit ? (String(hit.f) + (hit.t || '')).padEnd(W, '-') : '-'.repeat(W);
        o += `<span class="c${hit ? '' : ' dm'}" data-i="${i}">${txt}</span>`;
      });
      rows.push(o + '<span class="dm">|</span>');
    }
    return `<div class="tabbox" role="img" aria-label="${esc(opt.label || 'Tablatura')}">${rows.join('\n')}</div>`;
  };

  /* ---------- círculo de quintas ---------- */
  S.circle = (sel, mode) => {
    const C = T.CIRCLE, R1 = 138, R2 = 98, R3 = 60, cx = 150, cy = 150;
    const pt = (r, a) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
    const seg = (ra, rb, i) => {
      const a0 = (i - 0.5) * Math.PI / 6, a1 = (i + 0.5) * Math.PI / 6;
      const [x1, y1] = pt(ra, a0), [x2, y2] = pt(ra, a1), [x3, y3] = pt(rb, a1), [x4, y4] = pt(rb, a0);
      return `M${x1.toFixed(1)} ${y1.toFixed(1)}A${ra} ${ra} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}L${x3.toFixed(1)} ${y3.toFixed(1)}A${rb} ${rb} 0 0 0 ${x4.toFixed(1)} ${y4.toFixed(1)}Z`;
    };
    const n = (sel + 11) % 12, m = (sel + 1) % 12;
    let o = `<svg class="circ" viewBox="0 0 300 300" role="img" aria-label="Círculo de quintas"><defs><linearGradient id="cgrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f7bff"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>`;
    for (let i = 0; i < 12; i++) {
      const rel = i === sel ? 'sel' : (i === n || i === m) ? 'nb' : '';
      const [tx, ty] = pt((R1 + R2) / 2, i * Math.PI / 6), [ux, uy] = pt((R2 + R3) / 2, i * Math.PI / 6);
      const isMin = mode === 'm';
      o += `<g class="cg" data-i="${i}" tabindex="0" role="button" aria-label="${C.maj[i]} mayor / ${C.min[i]} menor">
        <path class="cm ${!isMin ? rel : ''}" d="${seg(R1, R2, i)}"/><text class="ct" x="${tx.toFixed(1)}" y="${(ty + 5).toFixed(1)}" text-anchor="middle">${C.maj[i]}</text>
        <path class="cn ${isMin ? rel : ''}" d="${seg(R2, R3, i)}"/><text class="ct2" x="${ux.toFixed(1)}" y="${(uy + 4).toFixed(1)}" text-anchor="middle">${C.min[i]}</text></g>`;
    }
    o += `<circle class="chub" cx="150" cy="150" r="${R3 - 4}"/>`;
    return o + '</svg>';
  };
})(self.G = self.G || {});
