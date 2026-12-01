/* chords.js · formas de acordes (abiertas y de cejilla), tríadas de requinto y patrones de arpegio */
(function (G) {
  'use strict';
  const T = G.T, mod = T.mod;
  const X = -1;

  /* formas abiertas: 'raíz|calidad' -> [trastes por cuerda (6ª→1ª), dedos] */
  const OPEN = {
    '0|M': [[X, 3, 2, 0, 1, 0], [0, 3, 2, 0, 1, 0]],
    '2|M': [[X, X, 0, 2, 3, 2], [0, 0, 0, 1, 3, 2]],
    '4|M': [[0, 2, 2, 1, 0, 0], [0, 2, 3, 1, 0, 0]],
    '7|M': [[3, 2, 0, 0, 0, 3], [2, 1, 0, 0, 0, 3]],
    '9|M': [[X, 0, 2, 2, 2, 0], [0, 0, 1, 2, 3, 0]],
    '4|m': [[0, 2, 2, 0, 0, 0], [0, 2, 3, 0, 0, 0]],
    '9|m': [[X, 0, 2, 2, 1, 0], [0, 0, 2, 3, 1, 0]],
    '2|m': [[X, X, 0, 2, 3, 1], [0, 0, 0, 2, 3, 1]],
    '11|7': [[X, 2, 1, 2, 0, 2], [0, 2, 1, 3, 0, 4]],
    '0|7': [[X, 3, 2, 3, 1, 0], [0, 3, 2, 4, 1, 0]],
    '2|7': [[X, X, 0, 2, 1, 2], [0, 0, 0, 2, 1, 3]],
    '4|7': [[0, 2, 0, 1, 0, 0], [0, 2, 0, 1, 0, 0]],
    '7|7': [[3, 2, 0, 0, 0, 1], [3, 2, 0, 0, 0, 1]],
    '9|7': [[X, 0, 2, 0, 2, 0], [0, 0, 2, 0, 3, 0]],
    '4|m7': [[0, 2, 0, 0, 0, 0], [0, 2, 0, 0, 0, 0]],
    '9|m7': [[X, 0, 2, 0, 1, 0], [0, 0, 2, 0, 1, 0]],
    '2|m7': [[X, X, 0, 2, 1, 1], [0, 0, 0, 2, 1, 1]],
    '0|M7': [[X, 3, 2, 0, 0, 0], [0, 3, 2, 0, 0, 0]],
    '5|M7': [[X, X, 3, 2, 1, 0], [0, 0, 3, 2, 1, 0]],
    '9|M7': [[X, 0, 2, 1, 2, 0], [0, 0, 2, 1, 3, 0]],
    '2|M7': [[X, X, 0, 2, 2, 2], [0, 0, 0, 1, 2, 3]],
    '7|M7': [[3, 2, 0, 0, 0, 2], [3, 2, 0, 0, 0, 1]],
    '4|M7': [[0, 2, 1, 1, 0, 0], [0, 3, 1, 2, 0, 0]],
    '9|sus4': [[X, 0, 2, 2, 3, 0], [0, 0, 1, 2, 3, 0]],
    '2|sus4': [[X, X, 0, 2, 3, 3], [0, 0, 0, 1, 2, 3]],
    '4|sus4': [[0, 2, 2, 2, 0, 0], [0, 2, 3, 4, 0, 0]],
    '9|sus2': [[X, 0, 2, 2, 0, 0], [0, 0, 1, 2, 0, 0]],
    '2|sus2': [[X, X, 0, 2, 3, 0], [0, 0, 0, 1, 2, 0]],
    '0|add9': [[X, 3, 2, 0, 3, 0], [0, 2, 1, 0, 3, 0]],
    '9|6': [[X, 0, 2, 2, 2, 2], [0, 0, 1, 1, 1, 1]],
    '0|6': [[X, 3, 2, 2, 1, 0], [0, 4, 2, 3, 1, 0]],
    '11|dim': [[X, 2, 3, 4, 3, X], [0, 1, 2, 4, 3, 0]],
    '7|6': [[3, 2, 0, 0, 0, 0], [3, 2, 0, 0, 0, 0]],
    '4|m6': [[0, 2, 2, 0, 2, 0], [0, 2, 3, 0, 4, 0]],
    '9|m6': [[X, 0, 2, 2, 1, 2], [0, 0, 2, 3, 1, 4]],
    '2|m6': [[X, X, 0, 2, 0, 1], [0, 0, 0, 2, 0, 1]],
    '4|9': [[0, 2, 0, 1, 0, 2], [0, 2, 0, 1, 0, 3]],
    '9|9': [[X, 0, 2, 4, 2, 3], [0, 0, 1, 4, 2, 3]],
    '0|9': [[X, 3, 2, 3, 3, 3], [0, 2, 1, 3, 3, 3]],
    '0|M9': [[X, 3, 2, 4, 3, 0], [0, 2, 1, 4, 3, 0]],
    '9|M9': [[X, 0, 2, 1, 0, 0], [0, 0, 2, 1, 0, 0]],
    '2|M9': [[X, X, 0, 2, 2, 0], [0, 0, 0, 1, 2, 0]],
    '9|m9': [[X, 0, 5, 5, 0, 0], [0, 0, 3, 4, 0, 0]],
    '4|m9': [[0, 2, 0, 0, 0, 2], [0, 2, 0, 0, 0, 3]],
    '9|7sus4': [[X, 0, 2, 0, 3, 0], [0, 0, 2, 0, 3, 0]],
    '4|7sus4': [[0, 2, 0, 2, 0, 0], [0, 1, 0, 2, 0, 0]],
    '2|7sus4': [[X, X, 0, 2, 1, 3], [0, 0, 0, 2, 1, 3]],
    '9|madd9': [[X, 0, 2, 4, 1, 0], [0, 0, 2, 4, 1, 0]],
    '4|madd9': [[0, 2, 4, 0, 0, 0], [0, 1, 3, 0, 0, 0]],
    '4|5': [[0, 2, 2, X, X, X], [0, 1, 2, 0, 0, 0]],
    '9|5': [[X, 0, 2, 2, X, X], [0, 0, 1, 2, 0, 0]],
    '2|5': [[X, X, 0, 2, 3, X], [0, 0, 0, 1, 2, 0]]
  };

  /* formas movibles (cejilla): o = [offset, ...] relativo al traste de la raíz; X = cuerda muda */
  const E = {  /* raíz en la 6ª cuerda */
    M: [[0, 2, 2, 1, 0, 0], [1, 3, 4, 2, 1, 1]],
    m: [[0, 2, 2, 0, 0, 0], [1, 3, 4, 1, 1, 1]],
    '7': [[0, 2, 0, 1, 0, 0], [1, 3, 1, 2, 1, 1]],
    m7: [[0, 2, 0, 0, 0, 0], [1, 3, 1, 1, 1, 1]],
    M7: [[0, 2, 1, 1, 0, 0], [1, 4, 2, 3, 1, 1]],
    sus4: [[0, 2, 2, 2, 0, 0], [1, 2, 3, 4, 1, 1]],
    '6': [[0, 2, 2, 1, 2, 0], [1, 3, 4, 2, 4, 1]],
    sus2: [[0, 2, 4, 4, 0, 0], [1, 2, 4, 3, 1, 1]],
    add9: [[0, 2, 2, 1, 0, 2], [0, 2, 3, 1, 0, 4]],
    m6: [[0, 2, 2, 0, 2, 0], [1, 3, 4, 1, 2, 1]],
    '9': [[0, 2, 0, 1, 0, 2], [1, 3, 1, 2, 1, 4]],
    M9: [[0, 2, 1, 1, 0, 2], [1, 4, 2, 3, 1, 4]],
    m9: [[0, 2, 0, 0, 0, 2], [1, 3, 1, 1, 1, 4]],
    '7sus4': [[0, 2, 0, 2, 0, 0], [1, 3, 1, 4, 1, 1]],
    madd9: [[0, 2, 4, 0, 0, 0], [1, 2, 4, 1, 1, 1]],
    '5': [[0, 2, 2, X, X, X], [1, 3, 4, 0, 0, 0]]
  };
  const A = {  /* raíz en la 5ª cuerda */
    M: [[X, 0, 2, 2, 2, 0], [0, 1, 3, 3, 3, 1], 1],
    m: [[X, 0, 2, 2, 1, 0], [0, 1, 3, 4, 2, 1], 1],
    '7': [[X, 0, 2, 0, 2, 0], [0, 1, 3, 1, 4, 1], 1],
    m7: [[X, 0, 2, 0, 1, 0], [0, 1, 3, 1, 2, 1], 1],
    M7: [[X, 0, 2, 1, 2, 0], [0, 1, 3, 2, 4, 1], 1],
    sus4: [[X, 0, 2, 2, 3, 0], [0, 1, 2, 3, 4, 1], 1],
    sus2: [[X, 0, 2, 2, 0, 0], [0, 1, 3, 4, 1, 1], 1],
    '6': [[X, 0, 2, 2, 2, 2], [0, 1, 3, 3, 3, 3], 1],
    dim: [[X, 0, 1, 2, 1, X], [0, 1, 2, 4, 3, 0], 0],
    m7b5: [[X, 0, 1, 0, 1, X], [0, 1, 3, 2, 4, 0], 0],
    dim7: [[X, 0, 1, -1, 1, X], [0, 2, 3, 1, 4, 0], 0],
    aug: [[X, 0, 3, 2, 2, 1], [0, 1, 4, 3, 3, 2], 0],
    m6: [[X, 0, 2, 2, 1, 2], [0, 1, 3, 4, 2, 4], 1],
    add9: [[X, 0, 2, 4, 2, 0], [0, 1, 2, 4, 3, 0], 1],
    '9': [[X, 0, -1, 0, 0, X], [0, 2, 1, 3, 4, 0], 0],
    M9: [[X, 0, -1, 1, 0, X], [0, 2, 1, 4, 3, 0], 0],
    '7sus4': [[X, 0, 2, 0, 3, 0], [0, 1, 3, 1, 4, 1], 1],
    madd9: [[X, 0, 2, 4, 1, 0], [0, 1, 3, 4, 2, 1], 1],
    '7#9': [[X, 0, -1, 0, 1, X], [0, 2, 1, 3, 4, 0], 0],
    '5': [[X, 0, 2, 2, X, X], [0, 1, 3, 4, 0, 0], 0]
  };
  const shift = (frets, r) => { let o = frets.map(f => f === X ? X : f + r); const m = Math.min(...o.filter(f => f >= 0)); if (m < 0) o = o.map(f => f === X ? X : f + 12); return o; };

  /* todas las formas de un acorde, de la más grave (cerca de la cejilla 0) a la más aguda */
  T.voicings = (root, q) => {
    root = mod(root);
    const out = [], seen = new Set();
    const add = v => { const k = v.frets.join(','); if (!seen.has(k)) { seen.add(k); out.push(v); } };
    const op = OPEN[root + '|' + q];
    if (op) add({ frets: op[0], fingers: op[1], kind: 'abierta', label: 'Posición abierta', barre: null });
    const rE = mod(root - 4), rA = mod(root - 9);
    if (E[q] && (rE > 0 || !op)) {
      const e = E[q];
      add({ frets: shift(e[0], rE), fingers: e[1], kind: 'cejilla', label: rE ? 'Cejilla · forma de Mi · traste ' + rE : 'Forma de Mi', barre: rE && !e[0].includes(X) ? { fret: rE, from: 0, to: 5 } : null });
    }
    if (A[q] && (rA > 0 || !op)) {
      const a = A[q];
      add({ frets: shift(a[0], rA), fingers: a[1], kind: 'cejilla', label: rA ? (a[2] ? 'Cejilla · forma de La · traste ' : 'Forma de La · traste ') + rA : 'Forma de La', barre: rA && a[2] ? { fret: rA, from: 1, to: 5 } : null });
    }
    out.sort((a, b) => Math.min(...a.frets.filter(f => f >= 0)) - Math.min(...b.frets.filter(f => f >= 0)));
    return out;
  };
  /* sonido de un voicing (notas MIDI de grave a agudo) */
  T.voiceMidi = frets => frets.map((f, s) => f < 0 ? null : T.OPEN[s] + f).filter(x => x != null);
  /* papel de cada cuerda dentro del acorde: r (raíz) t (tercera) f (quinta) s (séptima/otra) */
  T.roles = (frets, root, q) => {
    const Q = T.Q[q];
    return frets.map((f, s) => {
      if (f < 0) return null;
      const iv = mod(T.pcAt(s, f) - root), i = Q.s.findIndex(x => mod(x) === iv);
      if (i < 0) return 's';
      const dg = Q.d[i];
      return dg === 1 ? 'r' : (dg === 3 || dg === 2 || dg === 4) ? 't' : dg === 5 ? 'f' : 's';
    });
  };

  /* ---------- figuras de requinto: tríadas en grupos de 3 cuerdas ---------- */
  T.SETS = [
    { id: '123', n: '1ª-2ª-3ª', d: 'cuerdas más agudas', s: [3, 4, 5] },
    { id: '234', n: '2ª-3ª-4ª', d: 'cuerdas agudas y medias', s: [2, 3, 4] },
    { id: '345', n: '3ª-4ª-5ª', d: 'cuerdas medias', s: [1, 2, 3] },
    { id: '456', n: '4ª-5ª-6ª', d: 'cuerdas graves', s: [0, 1, 2] }
  ];
  T.INV = ['Fundamental', '1ª inversión', '2ª inversión'];
  /* tones: índices dentro del acorde (por defecto raíz-3ª-5ª; en acordes con 7ª, raíz-3ª-7ª) */
  T.triads = (root, q, set, maxFret) => {
    root = mod(root);
    maxFret = maxFret || 12;
    const Q = T.Q[q], tones = Q.s.length > 3 && q !== '6' && q !== 'add9' ? [0, 1, 3] : [0, 1, 2];
    const pcs = tones.map(i => mod(root + Q.s[i]));
    const out = [];
    for (let a = 0; a <= maxFret; a++) for (let b = 0; b <= maxFret; b++) for (let c = 0; c <= maxFret; c++) {
      const fr = [a, b, c], p = fr.map((f, i) => T.pcAt(set[i], f));
      if (new Set(p).size !== 3 || !pcs.every(x => p.includes(x))) continue;
      const nz = fr.filter(f => f > 0);
      if (nz.length && Math.max(...nz) - Math.min(...nz) > 3) continue;
      if (nz.length < 3 && nz.length && Math.max(...nz) > 5) continue;   /* cuerdas al aire solo cerca de la cejuela */
      const full = [X, X, X, X, X, X];
      fr.forEach((f, i) => { full[set[i]] = f; });
      const bass = pcs.indexOf(p[0]);
      out.push({ frets: full, set, inv: bass, bassDeg: tones[bass], lo: nz.length ? Math.min(...nz) : 0 });
    }
    out.sort((x, y) => x.lo - y.lo || x.inv - y.inv);
    return out;
  };

  /* ---------- patrones de arpegio (a = pulgar, 'B' bajo, 'C' bajo alterno, 1-3 = cuerdas agudas) ---------- */
  T.PATTERNS = [
    { id: 'pima', n: 'p-i-m-a', level: 1, steps: ['B', 3, 2, 1], desc: 'El arpegio básico: el pulgar toca el bajo y los dedos i, m, a suben por las tres cuerdas agudas.' },
    { id: 'pimami', n: 'p-i-m-a-m-i', level: 1, steps: ['B', 3, 2, 1, 2, 3], desc: 'Sube y baja. Ideal para baladas lentas en 6/8 o en 4/4 con corcheas.' },
    { id: 'pimi', n: 'p-i-m-i', level: 1, steps: ['B', 3, 2, 3], desc: 'Más sencillo: usa solo dos cuerdas agudas. Bueno para empezar a coordinar.' },
    { id: 'alt', n: 'Bajo alterno', level: 2, steps: ['B', 3, 2, 'C', 3, 1], desc: 'El pulgar alterna entre la nota grave de la raíz y la siguiente cuerda. Da movimiento, muy usado en folk y baladas.' },
    { id: 'vals', n: 'Vals (3/4)', level: 2, steps: ['B', 3, 2, 3, 2, 1], desc: 'Seis notas con acento en la primera. Sirve para el compás de 3/4.' },
    { id: 'rev', n: 'Descendente', level: 2, steps: [1, 2, 3, 'B', 3, 2], desc: 'Empieza en la cuerda aguda y baja al bajo. Se usa en introducciones.' },
    { id: 'tarrega', n: 'Tárrega (p-i-m-a-m-i · ×2)', level: 3, steps: ['B', 3, 2, 1, 2, 3, 'C', 3, 2, 1, 2, 3], desc: 'Dos compases seguidos alternando el bajo. Obliga a mantener la forma del acorde firme.' }
  ];
  /* convierte un patrón en lista de cuerdas (índice 0 = 6ª) para una forma dada */
  T.patternStrings = (steps, frets) => {
    const played = frets.map((f, i) => f >= 0 ? i : -1).filter(i => i >= 0);
    const bass = played[0], alt = played[1] != null ? played[1] : played[0];
    return steps.map(t => t === 'B' ? bass : t === 'C' ? alt : 6 - t);
  };
})(self.G = self.G || {});
