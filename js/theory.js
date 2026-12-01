/* theory.js · teoría musical: notas, escalas, acordes y grados (números romanos) */
(function (G) {
  'use strict';
  const T = G.T = {};
  const mod = T.mod = (n, m = 12) => ((n % m) + m) % m;

  const LET = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  const AMER = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const LPC = [0, 2, 4, 5, 7, 9, 11];

  /* guitarra: índice 0 = 6ª cuerda (Mi grave) … 5 = 1ª cuerda (Mi agudo) */
  T.OPEN = [40, 45, 50, 55, 59, 64];
  T.OPEN_PC = T.OPEN.map(m => m % 12);
  T.STR_NAMES = ['Mi', 'La', 'Re', 'Sol', 'Si', 'Mi'];

  /* estilo de escritura de acordes: can = DO / la (como el cancionero), esp = Do / Lam, am = C / Am */
  T.style = 'can';

  /* ---------- ortografía de notas ---------- */
  const SHL = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [5, 1], [6, 0]];
  const FLL = [[0, 0], [1, -1], [1, 0], [2, -1], [2, 0], [3, 0], [4, -1], [4, 0], [5, -1], [5, 0], [6, -1], [6, 0]];
  const KM = [[0, 0], [1, -1], [1, 0], [2, -1], [2, 0], [3, 0], [3, 1], [4, 0], [5, -1], [5, 0], [6, -1], [6, 0]];
  const Km = [[0, 0], [0, 1], [1, 0], [2, -1], [2, 0], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [6, -1], [6, 0]];
  /* pref: 'flat' | 'sharp' | 'major' (tonalidades mayores usuales) | 'minor' | [letra, alteración] */
  T.spellRoot = (pc, pref) => {
    if (Array.isArray(pref)) return pref;
    pc = mod(pc);
    return (pref === 'flat' ? FLL : pref === 'sharp' ? SHL : pref === 'minor' ? Km : KM)[pc];
  };
  const acc = a => a > 0 ? '#'.repeat(a) : a < 0 ? 'b'.repeat(-a) : '';
  T.fmtNote = (L, a, style) => (style === 'am' ? AMER[L] : LET[L]) + acc(a);
  T.noteName = (pc, pref) => { const r = T.spellRoot(pc, pref || 'major'); return T.fmtNote(r[0], r[1], T.style); };
  T.DEG = ['1', 'b2', '2', 'b3', '3', '4', 'b5', '5', 'b6', '6', 'b7', '7'];
  const spellAt = (root, semis, ds, pref) => {
    const r = T.spellRoot(root, pref);
    return semis.map((st, i) => {
      const pc = mod(root + st), L = mod(r[0] + ds[i] - 1, 7);
      const a = mod(pc - LPC[L] + 6, 12) - 6;
      return { pc, L, a, semi: st % 12, deg: ds[i], label: T.DEG[st % 12], name: T.fmtNote(L, a, T.style) };
    });
  };

  /* ---------- escalas ---------- */
  const S7 = [1, 2, 3, 4, 5, 6, 7];
  T.SCALES = {
    mayor:    { n: 'Mayor',            s: [0, 2, 4, 5, 7, 9, 11], d: S7 },
    menor:    { n: 'Menor natural',    s: [0, 2, 3, 5, 7, 8, 10], d: S7, minor: 1 },
    armonica: { n: 'Menor armónica',   s: [0, 2, 3, 5, 7, 8, 11], d: S7, minor: 1 },
    melodica: { n: 'Menor melódica',   s: [0, 2, 3, 5, 7, 9, 11], d: S7, minor: 1 },
    pentm:    { n: 'Pentatónica menor', s: [0, 3, 5, 7, 10],      d: [1, 3, 4, 5, 7], minor: 1 },
    pentM:    { n: 'Pentatónica mayor', s: [0, 2, 4, 7, 9],       d: [1, 2, 3, 5, 6] },
    blues:    { n: 'Blues menor',      s: [0, 3, 5, 6, 7, 10],    d: [1, 3, 4, 5, 5, 7], minor: 1 },
    bluesM:   { n: 'Blues mayor',      s: [0, 2, 3, 4, 7, 9],     d: [1, 2, 3, 3, 5, 6] },
    dorico:   { n: 'Modo dórico',      s: [0, 2, 3, 5, 7, 9, 10], d: S7, minor: 1 },
    frigio:   { n: 'Modo frigio',      s: [0, 1, 3, 5, 7, 8, 10], d: S7, minor: 1 },
    lidio:    { n: 'Modo lidio',       s: [0, 2, 4, 6, 7, 9, 11], d: S7 },
    mixolidio:{ n: 'Modo mixolidio',   s: [0, 2, 4, 5, 7, 9, 10], d: S7 },
    locrio:   { n: 'Modo locrio',      s: [0, 1, 3, 5, 6, 8, 10], d: S7, minor: 1 }
  };
  T.scale = (root, id) => {
    const S = T.SCALES[id];
    const notes = spellAt(root, S.s, S.d, S.minor ? 'minor' : 'major');
    return { id, root: mod(root), notes, pcs: notes.map(n => n.pc), def: S };
  };
  /* fórmula en tonos/semitonos: T = tono, 1/2 = semitono (se agrupan 3 semitonos como T+1/2) */
  T.formula = id => {
    const s = T.SCALES[id].s.concat(12), out = [];
    for (let i = 1; i < s.length; i++) {
      const d = s[i] - s[i - 1];
      out.push(d === 1 ? '½' : d === 2 ? 'T' : d === 3 ? 'T½' : d === 4 ? '2T' : String(d));
    }
    return out;
  };

  /* ---------- acordes ---------- */
  T.Q = {
    M:    { s: [0, 4, 7],         d: [1, 3, 5],    n: 'Mayor' },
    m:    { s: [0, 3, 7],         d: [1, 3, 5],    n: 'Menor' },
    '7':  { s: [0, 4, 7, 10],     d: [1, 3, 5, 7], n: 'Séptima dominante' },
    m7:   { s: [0, 3, 7, 10],     d: [1, 3, 5, 7], n: 'Menor séptima' },
    M7:   { s: [0, 4, 7, 11],     d: [1, 3, 5, 7], n: 'Mayor séptima' },
    dim:  { s: [0, 3, 6],         d: [1, 3, 5],    n: 'Disminuido' },
    m7b5: { s: [0, 3, 6, 10],     d: [1, 3, 5, 7], n: 'Semidisminuido' },
    dim7: { s: [0, 3, 6, 9],      d: [1, 3, 5, 7], n: 'Disminuido séptima' },
    sus4: { s: [0, 5, 7],         d: [1, 4, 5],    n: 'Suspendido 4' },
    sus2: { s: [0, 2, 7],         d: [1, 2, 5],    n: 'Suspendido 2' },
    aug:  { s: [0, 4, 8],         d: [1, 3, 5],    n: 'Aumentado' },
    '6':  { s: [0, 4, 7, 9],      d: [1, 3, 5, 6], n: 'Sexta' },
    add9: { s: [0, 4, 7, 14],     d: [1, 3, 5, 9], n: 'Añadida 9' },
    '5':    { s: [0, 7],            d: [1, 5],       n: 'Acorde de potencia' },
    m6:     { s: [0, 3, 7, 9],      d: [1, 3, 5, 6], n: 'Menor sexta' },
    '9':    { s: [0, 4, 7, 10, 14], d: [1, 3, 5, 7, 9], n: 'Novena dominante' },
    M9:     { s: [0, 4, 7, 11, 14], d: [1, 3, 5, 7, 9], n: 'Mayor novena' },
    m9:     { s: [0, 3, 7, 10, 14], d: [1, 3, 5, 7, 9], n: 'Menor novena' },
    '7sus4':{ s: [0, 5, 7, 10],     d: [1, 4, 5, 7], n: 'Séptima suspendida' },
    madd9:  { s: [0, 3, 7, 14],     d: [1, 3, 5, 9], n: 'Menor con 9 añadida' },
    '7#9':  { s: [0, 4, 7, 10, 15], d: [1, 3, 5, 7, 9], n: 'Séptima con 9 aumentada' }
  };
  const MINORFAM = new Set(['m', 'm7', 'dim', 'm7b5', 'dim7', 'm6', 'm9', 'madd9']);
  const SUF = {
    can: { M: '', m: '', '7': '7', m7: '7', M7: 'maj7', dim: '°', m7b5: 'ø', dim7: '°7', sus4: 'sus4', sus2: 'sus2', aug: '+', '6': '6', add9: 'add9', '5': '5', m6: '6', '9': '9', M9: 'maj9', m9: '9', '7sus4': '7sus4', madd9: 'add9', '7#9': '7#9' },
    gen: { M: '', m: 'm', '7': '7', m7: 'm7', M7: 'maj7', dim: 'dim', m7b5: 'm7b5', dim7: 'dim7', sus4: 'sus4', sus2: 'sus2', aug: 'aug', '6': '6', add9: 'add9', '5': '5', m6: 'm6', '9': '9', M9: 'maj9', m9: 'm9', '7sus4': '7sus4', madd9: 'madd9', '7#9': '7#9' }
  };
  T.chordTones = (root, q, pref) => {
    const Q = T.Q[q];
    return spellAt(root, Q.s, Q.d, pref || 'major');
  };
  T.chordName = (root, q, pref, style) => {
    style = style || T.style;
    const r = T.spellRoot(root, pref || 'major'), a = acc(r[1]);
    if (style === 'can') {
      const base = MINORFAM.has(q) ? LET[r[0]].toLowerCase() : LET[r[0]].toUpperCase();
      return base + a + SUF.can[q];
    }
    return (style === 'am' ? AMER[r[0]] : LET[r[0]]) + a + SUF.gen[q];
  };

  /* ---------- grados (números romanos) ---------- */
  const NUM = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7 };
  const MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10];
  const RX = /^([b#]?)(VII|VI|IV|V|III|II|I|vii|vi|iv|v|iii|ii|i)(maj7|maj9|M7|M9|m7b5|ø7|ø|°7|°|dim|7sus4|sus4|sus2|aug|\+|add9|m6|m9|7#9|9|7|6|5)?(?:\/(.+))?$/;
  /* en tonalidad menor, los números se cuentan sobre la escala menor natural (VII = ♭VII del mayor) */
  T.roman = (tok, key, mode) => {
    const m = tok.match(RX);
    if (!m) return null;
    const ac = m[1], num = m[2], suf = m[3], sec = m[4];
    if (sec) {
      const tgt = T.roman(sec, key, mode);
      if (!tgt) return null;
      const c = T.roman(tok.replace(/\/.*$/, ''), tgt.root, 'M');
      if (!c) return null;
      c.token = tok; c.sec = sec;
      return c;
    }
    const up = num === num.toUpperCase(), deg = NUM[num.toLowerCase()];
    /* en menor, ♭III ♭VI ♭VII ya vienen en la escala: la «b» no suma otro bemol */
    const flatNoop = mode === 'm' && ac === 'b' && (deg === 3 || deg === 6 || deg === 7);
    const off = (mode === 'm' ? MIN : MAJ)[deg - 1] + (ac === 'b' && !flatNoop ? -1 : ac === '#' ? 1 : 0);
    let q = up ? 'M' : 'm';
    switch (suf) {
      case '7': q = up ? '7' : 'm7'; break;
      case 'maj7': case 'M7': q = 'M7'; break;
      case '°': case 'dim': q = 'dim'; break;
      case '°7': q = 'dim7'; break;
      case 'ø': case 'ø7': case 'm7b5': q = 'm7b5'; break;
      case 'sus4': q = 'sus4'; break;
      case 'sus2': q = 'sus2'; break;
      case 'aug': case '+': q = 'aug'; break;
      case 'add9': q = up ? 'add9' : 'madd9'; break;
      case '6': q = up ? '6' : 'm6'; break;
      case 'm6': q = 'm6'; break;
      case 'maj9': case 'M9': q = 'M9'; break;
      case '9': q = up ? '9' : 'm9'; break;
      case 'm9': q = 'm9'; break;
      case '7sus4': q = '7sus4'; break;
      case '7#9': q = '7#9'; break;
      case '5': q = '5'; break;
    }
    return { token: tok, deg, root: mod(key + off), q, pref: ac === 'b' && !flatNoop ? 'flat' : ac === '#' ? 'sharp' : 'major' };
  };
  T.prettyRoman = tok => tok.replace(/^b/, '♭').replace(/^#/, '♯').replace(/\/b/, '/♭');

  /* acordes de una tonalidad */
  T.DIA = {
    M: { t: ['M', 'm', 'm', 'M', 'M', 'm', 'dim'], s: ['M7', 'm7', 'm7', 'M7', '7', 'm7', 'm7b5'], r: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'], fn: ['T', 'S', 'T', 'S', 'D', 'T', 'D'] },
    m: { t: ['m', 'dim', 'M', 'm', 'm', 'M', 'M'], s: ['m7', 'm7b5', 'M7', 'm7', 'm7', 'M7', '7'], r: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'], fn: ['T', 'S', 'T', 'S', 'D', 'S', 'D'] }
  };
  T.diatonic = (key, mode, sev) => {
    const D = T.DIA[mode], O = mode === 'm' ? MIN : MAJ;
    const sc = T.scale(key, mode === 'm' ? 'menor' : 'mayor').notes;
    return O.map((o, i) => ({
      deg: i + 1, roman: D.r[i], root: mod(key + o), q: (sev ? D.s : D.t)[i], fn: D.fn[i],
      sp: [sc[i].L, sc[i].a]
    }));
  };
  /* acorde "X" resuelto a objeto con nombre */
  T.chordOf = (tok, key, mode) => {
    const c = T.roman(tok, key, mode);
    if (!c) return null;
    c.name = T.chordName(c.root, c.q, c.pref);
    c.roman = T.prettyRoman(tok);
    return c;
  };

  /* ---------- guitarra: notas en el mástil ---------- */
  T.pcAt = (s, f) => mod(T.OPEN_PC[s] + f);
  T.midiAt = (s, f) => T.OPEN[s] + f;
  /* todas las posiciones (cuerda, traste) de un conjunto de notas */
  T.onNeck = (pcs, from, to) => {
    const out = [];
    for (let s = 0; s < 6; s++) for (let f = from; f <= to; f++) if (pcs.includes(T.pcAt(s, f))) out.push({ s, f });
    return out;
  };

  /* ---------- círculo de quintas ---------- */
  T.CIRCLE = {
    maj: ['Do', 'Sol', 'Re', 'La', 'Mi', 'Si', 'Fa#', 'Reb', 'Lab', 'Mib', 'Sib', 'Fa'],
    min: ['la', 'mi', 'si', 'fa#', 'do#', 'sol#', 'mib', 'sib', 'fa', 'do', 'sol', 're'],
    pc: [0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5],
    sig: [0, 1, 2, 3, 4, 5, 6, -5, -4, -3, -2, -1]
  };
  T.keySig = n => {
    const sh = ['Fa', 'Do', 'Sol', 'Re', 'La', 'Mi', 'Si'], fl = ['Si', 'Mi', 'La', 'Re', 'Sol', 'Do', 'Fa'];
    if (!n) return [];
    return n > 0 ? sh.slice(0, n).map(x => x + '#') : fl.slice(0, -n).map(x => x + 'b');
  };
})(self.G = self.G || {});
