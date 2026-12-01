/* v-ruta.js · ruta de aprendizaje: un orden recomendado, sin bloqueos */
(function (G) {
  'use strict';
  const T = G.T, S = G.S, U = G.U, C = G.C, esc = S.esc;
  const key = (st, s) => st.id + '.' + s.id;
  const all = () => G.RUTA.flatMap(st => st.steps.map(s => ({ st, s, k: key(st, s) })));
  const R = G.Ruta = {
    done: () => all().filter(x => U.st.ruta[x.k]).length,
    total: () => all().length,
    next: () => all().find(x => !U.st.ruta[x.k]) || null
  };
  let open = null;

  U.view('ruta', 'Ruta de aprendizaje', el => {
    const nx = R.next(), d = R.done(), n = R.total();
    if (open == null) open = nx ? nx.st.id : G.RUTA[0].id;
    el.innerHTML = C.head('Ruta de aprendizaje', 'Un camino ordenado, de cero a tus primeros solos') +
      `<div class="card"><div class="row" style="justify-content:space-between"><div><b style="font:800 1.3rem var(--disp)">${d} de ${n}</b> <span class="nt" style="margin:0">pasos completados</span></div>
        ${nx ? `<button class="btn p" data-go="${nx.s.go[0]}">${S.icon('play')}Continuar</button>` : '<span class="badge t">¡Ruta completa!</span>'}</div>
        <div class="meter" style="margin-top:10px" role="progressbar" aria-valuenow="${d}" aria-valuemax="${n}"><i style="width:${100 * d / n}%"></i></div>
        <p class="nt">Nada está bloqueado: puedes saltar a cualquier paso. Marca los pasos cuando sientas que los dominas y usa «Repasar» para un mini reto de práctica.</p></div>` +
      G.RUTA.map((st, i) => {
        const dn = st.steps.filter(s => U.st.ruta[key(st, s)]).length, isDone = dn === st.steps.length, isOpen = open === st.id;
        return `<section class="stage ${isDone ? 'done' : ''}"><button class="stage-h" data-st="${st.id}" aria-expanded="${isOpen}" style="display:flex;gap:12px;align-items:center;padding:14px 16px;width:100%;border:0;background:none;text-align:left;color:inherit">
          <span class="sn" style="display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:${isDone ? 'var(--ok)' : 'var(--grad)'};color:#fff;font:800 1.05rem var(--disp);flex:none">${isDone ? S.icon('check') : i + 1}</span>
          <span style="flex:1;min-width:0"><b style="display:block;font:800 1.02rem var(--disp)">${esc(st.t)}</b><span class="nt" style="margin:0">${esc(st.d)}</span><div class="meter" style="margin-top:6px;height:5px"><i style="width:${100 * dn / st.steps.length}%"></i></div></span>
          <span class="nt" style="margin:0">${dn}/${st.steps.length}</span></button>
          ${isOpen ? `<div class="steps">${st.steps.map(s => `<div class="step"><button class="ck" data-ck="${key(st, s)}" aria-pressed="${!!U.st.ruta[key(st, s)]}" aria-label="Marcar como hecho">${S.icon('check')}</button>
            <div style="flex:1;min-width:0"><h4>${esc(s.t)}</h4><p>${esc(s.d)}</p><div class="row"><button class="btn sm p" data-go="${s.go[0]}">${esc(s.go[1])}</button>${s.rev ? `<button class="btn sm" data-go="/practica/${s.rev}">${S.icon('target')}Repasar</button>` : ''}</div></div></div>`).join('')}</div>` : ''}</section>`;
      }).join('');
    el.addEventListener('click', e => {
      const g = e.target.closest('[data-go]'); if (g) { U.go(g.dataset.go.replace(/^\/?/, '/')); return; }
      const c = e.target.closest('[data-ck]'); if (c) { const k = c.dataset.ck; if (U.st.ruta[k]) delete U.st.ruta[k]; else U.st.ruta[k] = 1; U.save('ruta'); U.render(); return; }
      const h = e.target.closest('[data-st]'); if (h) { open = open === h.dataset.st ? '' : h.dataset.st; U.render(); }
    });
  });
})(self.G = self.G || {});
