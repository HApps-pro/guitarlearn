/* main.js · arranque y service worker */
(function (G) {
  'use strict';
  G.U.init();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
  }
})(self.G);
