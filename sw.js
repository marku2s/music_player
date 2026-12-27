/* Offline support for music-player.html when it is served from a website (e.g. GitHub Pages).
   Not needed when you open the file straight from your disk. Your music lives in the browser's
   IndexedDB, never in this cache. */
const CACHE = 'adfree-music-v1';
const FILES = ['./', './music-player.html', './manifest.webmanifest', './song-library.html', './song-library.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // network first (so updates show up), cache as fallback when offline
  e.respondWith(fetch(req).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req).then(r => r || caches.match('./music-player.html'))));
});
