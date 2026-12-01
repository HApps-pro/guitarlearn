/* v-inicio.js · pantalla de inicio */
(function (G) {
  'use strict';
  const U = G.U, S = G.S, C = G.C, esc = S.esc;
  const TIPS = [
    'Practica 10 minutos al día en vez de una hora el sábado: la memoria muscular se forma con repetición corta.',
    'Aprende las progresiones en grados (I – V – vi – IV): así las tocas en cualquier tono con solo cambiar la tonalidad.',
    'Cuando un cambio de acorde falle, practica solo ese cambio despacio, con metrónomo, antes de tocar la canción entera.',
    'El dedo índice en cejilla no necesita fuerza bruta: acércalo al traste y apoya el pulgar detrás del mástil.',
    'La pentatónica menor te sirve para improvisar sobre acordes menores y sobre el blues: es la escala más rentable.',
    'En la progresión de la canción que ya conoces, busca el V7 (SOL7 en Do): es el acorde que “pide” volver a casa.',
    'Si dudas entre dos tonalidades, mira el último acorde de la canción: suele ser la tónica.'
  ];
  U.view('inicio', 'Inicio', el => {
    const R = G.Ruta, d = R.done(), n = R.total(), nx = R.next(), s = U.st.stats;
    const tip = TIPS[new Date().getDate() % TIPS.length];
    const tile = (r, ic, t, dsc) => `<button class="tile" data-go="${r}"><span class="ti">${S.icon(ic)}</span><span><b>${t}</b><span>${dsc}</span></span></button>`;
    el.innerHTML = `
      <section class="hero">
        ${S.icon('guitar', 'deco')}
        <h1>Aprende guitarra entendiendo lo que tocas</h1>
        <p>Acordes con su función, progresiones, ritmos, escalas, solos con tablatura y una ruta de aprendizaje paso a paso. Todo suena, todo es interactivo.</p>
        <div class="row">
          <button class="btn p" data-go="${nx ? nx.s.go[0].replace(/^\//, '') : 'ruta'}">${S.icon('play')}${nx ? 'Continuar: ' + esc(nx.s.t) : 'Ver mi ruta'}</button>
          <button class="btn" data-go="ruta">${S.icon('route')}Mi ruta</button>
        </div>
        <div class="meter" style="margin-top:14px;background:rgba(255,255,255,.18);border-color:transparent" role="progressbar" aria-valuenow="${d}" aria-valuemax="${n}"><i style="width:${100 * d / n}%;background:#fff"></i></div>
        <p style="margin:6px 0 0;font-size:.8rem;opacity:.8">${d} de ${n} pasos de la ruta</p>
      </section>
      <div class="grid g2">
        ${tile('acordes', 'chord', 'Acordes', 'Formas, tipos y cuándo usar cada uno')}
        ${tile('prog', 'prog', 'Progresiones', G.PROGS.length + ' progresiones completas, de básicas a complejas')}
        ${tile('mastil', 'neck', 'Mástil', 'Escalas en terceras, arpegios, requinto y solos con tablatura')}
        ${tile('ritmos', 'rhythm', 'Ritmos', G.RITMOS.length + ' ritmos: balada, rock, pasillo, sanjuanito, huayño…')}
        ${tile('cejilla', 'capo', 'Transportar y cejilla', 'Cambia de tono y encuentra dónde poner la cejilla')}
        ${tile('teoria', 'book', 'Teoría', G.LESSONS.length + ' lecciones: intervalos, escalas, grados y más')}
        ${tile('practica', 'target', 'Práctica', 'Retos de repaso, metrónomo y cuerdas de referencia')}
        ${tile('prog/cuaderno', 'note', 'Mi cuaderno', 'Tus escalas y progresiones por tonalidad')}
      </div>
      <div class="card" style="margin-top:14px"><h3>${S.icon('bulb')} Consejo del día</h3><p style="margin:0">${esc(tip)}</p></div>
      <div class="card"><h3>Tu progreso</h3>
        <div class="stats">
          <div class="stat"><b>${d}/${n}</b><span>pasos de la ruta</span></div>
          <div class="stat"><b>${s.tot ? Math.round(100 * s.ok / s.tot) + '%' : '–'}</b><span>aciertos en práctica</span></div>
          <div class="stat"><b>${s.best}</b><span>mejor racha</span></div>
        </div>
      </div>`;
    el.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) U.go('/' + b.dataset.go); });
  });
})(self.G = self.G || {});
