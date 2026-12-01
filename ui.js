/* ui.js · almacenamiento, avisos y diálogos propios (sin alert/confirm/prompt), rutas y ajustes */
(function (G) {
  'use strict';
  const U = G.U = {}, T = G.T, S = G.S, A = G.A;
  const $ = U.$ = (s, r) => (r || document).querySelector(s);
  U.$$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = U.esc = S.esc;

  /* ---------- almacenamiento (siempre con try/catch) ---------- */
  U.store = {
    get(k, d) { try { const v = localStorage.getItem('gt_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('gt_' + k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  };
  const st = U.st = {
    style: U.store.get('style', 'can'), vol: U.store.get('vol', 0.8), sound: U.store.get('sound', true),
    theme: U.store.get('theme', null), key: U.store.get('key', 7), mode: U.store.get('mode', 'M'),
    done: U.store.get('done', {}), timbre: U.store.get('timbre', 'nylon'), myr: U.store.get('myr', []), solo: U.store.get('solo', {}), ruta: U.store.get('ruta', {}), stats: U.store.get('stats', { ok: 0, tot: 0, best: 0, streak: 0 })
  };
  U.save = (k) => U.store.set(k, st[k]);
  T.style = st.style; A.on = st.sound; A.vol = st.vol; A.setTimbre(st.timbre);

  /* ---------- avisos (toast) ---------- */
  U.toast = (msg, kind) => {
    const box = $('#toasts'), t = document.createElement('div');
    t.className = 'toast ' + (kind || ''); t.setAttribute('role', 'status');
    t.innerHTML = (kind === 'ok' ? S.icon('check') : kind === 'err' ? S.icon('x') : S.icon('info')) + `<span>${esc(msg)}</span>`;
    box.appendChild(t);
    requestAnimationFrame(() => t.classList.add('in'));
    setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 250); }, 2800);
  };

  /* ---------- diálogos propios (hoja inferior) ---------- */
  let dlg = null;
  U.sheet = (title, body, actions) => new Promise(res => {
    if (dlg) { try { dlg.close(); } catch (e) { } }
    dlg = document.createElement('dialog'); dlg.className = 'sheet';
    dlg.innerHTML = `<div class="sh-h"><b>${esc(title)}</b><button class="ib" data-x aria-label="Cerrar">${S.icon('x')}</button></div><div class="sh-b">${body}</div>${actions && actions.length ? `<div class="sh-f">${actions.map((a, i) => `<button class="btn ${a.primary ? 'p' : ''} ${a.danger ? 'dg' : ''}" data-a="${i}">${esc(a.label)}</button>`).join('')}</div>` : ''}`;
    document.body.appendChild(dlg);
    let val = null;
    dlg.addEventListener('click', e => {
      if (e.target === dlg || e.target.closest('[data-x]')) dlg.close();
      const b = e.target.closest('[data-a]');
      if (b) { const a = actions[+b.dataset.a]; val = a.value !== undefined ? a.value : true; if (a.fn) a.fn(dlg); dlg.close(); }
    });
    dlg.addEventListener('close', () => { const d = dlg; dlg = null; d.remove(); res(val); });
    dlg.showModal();
    if (U.onSheet) U.onSheet(dlg);
  });
  U.confirm = (title, msg, okLabel, danger) => U.sheet(title, `<p>${esc(msg)}</p>`, [{ label: 'Cancelar', value: false }, { label: okLabel || 'Aceptar', primary: !danger, danger, value: true }]).then(v => !!v);

  /* ---------- controles reutilizables ---------- */
  U.seg = (name, opts, val, cls) => `<div class="seg ${cls || ''}" role="tablist" data-seg="${name}">${opts.map(o => `<button role="tab" data-v="${esc(o.v)}" aria-selected="${String(o.v) === String(val)}">${o.i ? S.icon(o.i) : ''}<span>${esc(o.t)}</span></button>`).join('')}</div>`;
  const ROOTS_M = ['Do', 'Do#', 'Re', 'Mib', 'Mi', 'Fa', 'Fa#', 'Sol', 'Lab', 'La', 'Sib', 'Si'];
  U.rootName = (pc, mode) => T.noteName(pc, mode === 'm' ? 'minor' : 'major');
  U.keyPicker = (key, mode, withMode) => `<div class="keys" role="radiogroup" aria-label="Tonalidad">${ROOTS_M.map((_, pc) => `<button class="kb" role="radio" data-act="key" data-v="${pc}" aria-checked="${pc === key}">${esc(U.rootName(pc, mode))}</button>`).join('')}</div>` +
    (withMode === false ? '' : U.seg('mode', [{ v: 'M', t: 'Mayor' }, { v: 'm', t: 'Menor' }], mode, 'sm'));
  U.keyName = (key, mode) => U.rootName(key, mode) + (mode === 'm' ? ' menor' : ' mayor');

  /* ---------- rutas ---------- */
  const views = U.views = {}, titles = {};
  U.view = (name, title, fn) => { views[name] = fn; titles[name] = title; };
  let cleanup = null;
  U.go = (path) => { if (location.hash === '#' + path) U.render(); else location.hash = path; };
  U.render = () => {
    const parts = (location.hash.replace(/^#\/?/, '') || 'inicio').split('/');
    const name = views[parts[0]] ? parts[0] : 'inicio';
    A.stop();
    if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; }
    const old = $('#view'), el = old.cloneNode(false);   /* elemento nuevo: así no se acumulan escuchas de eventos */
    old.replaceWith(el);
    el.dataset.view = name;
    cleanup = views[name](el, parts.slice(1)) || null;
    const NAVOF = { teoria: 'mas', practica: 'mas', cejilla: 'mas', ruta: 'inicio' };
    U.$$('.nav [data-r]').forEach(b => b.setAttribute('aria-current', b.dataset.r === (NAVOF[name] || name) ? 'page' : 'false'));
    document.title = (titles[name] ? titles[name] + ' · ' : '') + 'Aprende Guitarra';
    $('#main').scrollTop = 0; window.scrollTo(0, 0);
    el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter');
  };

  /* ---------- tema, ajustes e instalación ---------- */
  U.applyTheme = () => {
    const dark = st.theme ? st.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const m = $('meta[name=theme-color]'); if (m) m.content = dark ? '#070b19' : '#eef1f8';
  };
  let instEv = null;
  const isApp = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  self.addEventListener('beforeinstallprompt', e => { e.preventDefault(); instEv = e; });
  self.addEventListener('appinstalled', () => { instEv = null; U.toast('App instalada', 'ok'); });

  U.settings = () => {
    const ex = { can: 'DO · la · SOL7', esp: 'Do · Lam · Sol7', am: 'C · Am · G7' };
    const body = `
      <div class="fld"><label>Cómo escribir los acordes</label>${U.seg('style', [{ v: 'can', t: 'Cancionero' }, { v: 'esp', t: 'Español' }, { v: 'am', t: 'Letras' }], st.style)}<p class="nt" id="exS">${ex[st.style]}</p><p class="nt">Cancionero: mayor en MAYÚSCULA y menor en minúscula, como en tus apuntes.</p></div>
      <div class="fld"><label>Sonido</label>${U.seg('sound', [{ v: 'on', t: 'Activado', i: 'vol' }, { v: 'off', t: 'Silencio', i: 'mute' }], st.sound ? 'on' : 'off')}<input type="range" id="vol" min="0.2" max="1" step="0.05" value="${st.vol}" aria-label="Volumen"></div>
      <div class="fld"><label>Tipo de guitarra</label>${U.seg('timbre', A.timbres, st.timbre)}<p class="nt">Cambia el timbre de todos los sonidos: nylon (clásica, suave) o acero (acústica, más brillante).</p></div>
      <div class="fld"><label>Apariencia</label>${U.seg('theme', [{ v: 'auto', t: 'Automática' }, { v: 'light', t: 'Clara', i: 'sun' }, { v: 'dark', t: 'Oscura', i: 'moon' }], st.theme || 'auto')}</div>
      <div class="fld"><label>Instalar en el teléfono</label>${isApp() ? '<p class="nt">Ya estás usando la app instalada.</p>' : instEv ? '<button class="btn p" data-inst>' + S.icon('down') + 'Instalar la app</button>' : '<p class="nt">Android (Chrome): menú ⋮ → «Instalar aplicación». iPhone (Safari): Compartir → «Añadir a pantalla de inicio». Requiere que la app esté publicada en una dirección https.</p>'}</div>
      <div class="fld"><label>Tu progreso</label><p class="nt">${st.stats.ok} aciertos de ${st.stats.tot} respuestas · mejor racha ${st.stats.best} · ${Object.keys(st.done).length} lecciones vistas · ${Object.keys(st.ruta).length} pasos de la ruta</p><button class="btn dg" data-reset>Borrar mi progreso</button></div>`;
    U.onSheet = d => {
      d.addEventListener('click', async e => {
        const sb = e.target.closest('[data-seg] button');
        if (sb) {
          const n = sb.parentNode.dataset.seg, v = sb.dataset.v;
          if (n === 'style') { st.style = v; T.style = v; U.save('style'); $('#exS', d).textContent = ex[v]; }
          if (n === 'sound') { st.sound = v === 'on'; A.on = st.sound; U.save('sound'); }
          if (n === 'timbre') { st.timbre = v; A.setTimbre(v); U.save('timbre'); A.note(52, 0, 1.2, 0.5); A.note(59, 0.15, 1.2, 0.45); }
          if (n === 'theme') { st.theme = v === 'auto' ? null : v; U.save('theme'); U.applyTheme(); }
          U.$$('button', sb.parentNode).forEach(b => b.setAttribute('aria-selected', b === sb));
          if (n === 'style') U.render();
        }
        if (e.target.closest('[data-inst]') && instEv) { instEv.prompt(); try { await instEv.userChoice; } catch (x) { } instEv = null; }
        if (e.target.closest('[data-reset]')) {
          if (await U.confirm('¿Borrar tu progreso?', 'Se borran lecciones vistas y estadísticas de práctica. Tus ajustes se conservan.', 'Borrar', true)) {
            st.done = {}; st.ruta = {}; st.stats = { ok: 0, tot: 0, best: 0, streak: 0 }; U.save('done'); U.save('ruta'); U.save('stats'); U.toast('Progreso borrado', 'ok'); U.render();
          }
        }
      });
      $('#vol', d).addEventListener('input', e => { st.vol = +e.target.value; A.setVolume(st.vol); U.save('vol'); });
    };
    U.sheet('Ajustes', body);
  };
  U.updateSoundBtn = () => { const b = $('#bSound'); if (b) { b.innerHTML = S.icon(st.sound ? 'vol' : 'mute'); b.setAttribute('aria-pressed', st.sound); } };

  U.init = () => {
    U.applyTheme(); U.updateSoundBtn();
    $('#bSet').onclick = U.settings;
    $('#bSound').onclick = () => { st.sound = !st.sound; A.on = st.sound; U.save('sound'); U.updateSoundBtn(); if (!st.sound) A.stop(); U.toast(st.sound ? 'Sonido activado' : 'Sonido en silencio'); };
    addEventListener('hashchange', U.render);
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (!st.theme) U.applyTheme(); });
    /* los navegadores exigen un gesto del usuario para activar el audio */
    addEventListener('pointerdown', () => A.init(), { once: true });
    U.render();
  };
})(self.G = self.G || {});
