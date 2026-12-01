/* Service worker · Aprende Guitarra
   Para publicar una versión nueva, cambia el número de VERSION.
   Solo toca cachés con el prefijo "guit-": no interfiere con otras apps del mismo sitio. */
const VERSION = 'guit-v5';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css',
  'js/theory.js', 'js/chords.js', 'js/audio.js', 'js/svg.js', 'js/ui.js', 'js/data.js', 'js/data-ritmos.js', 'js/data-extra.js', 'js/common.js',
  'js/v-inicio.js', 'js/v-acordes.js', 'js/v-prog.js', 'js/v-mastil.js', 'js/v-teoria.js', 'js/v-practica.js', 'js/v-ritmos.js', 'js/v-solos.js', 'js/v-ruta.js', 'js/v-mas.js', 'js/main.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png', 'icons/logo.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('guit-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  /* primero la red (llegan las actualizaciones); sin internet, la copia guardada */
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(VERSION).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
});
