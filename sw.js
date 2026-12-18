const CACHE = 'jts-mro-v8';
const ASSETS = ['./', './index.html', './app.html', './manifest.webmanifest',
  './assets/logo.svg', './assets/icon.svg',
  './assets/img/hero_hangar.jpg', './assets/img/banner_dusk.jpg',
  './assets/img/fleet_challenger.jpg', './assets/img/fleet_gulfstream.jpg',
  './assets/img/fleet_global.jpg', './assets/img/craft_technician.jpg',
  './assets/img/craft_engine.jpg', './assets/img/avionics_cockpit.jpg',
  './assets/img/flight_overhead.jpg', './assets/img/facility_portrait.jpg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit ||
      fetch(e.request).then(res => {
        if (res && res.status === 200 && !res.redirected) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => caches.match('./index.html'))
    )
  );
});
