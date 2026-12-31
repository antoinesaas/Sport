const V = 'prepa-v17';
const FONTS = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];
const SHELL = ['/', '/index.html', '/manifest.json', '/apple-touch-icon.png', '/icon.svg', '/css/c1.css', '/css/c2.css', '/css/c3.css', '/js/s01.js', '/js/s02.js', '/js/s03.js', '/js/s04.js', '/js/s05.js', '/js/s06.js', '/js/s07.js', '/js/s08.js', '/js/s09.js', '/js/s10.js', '/js/s11.js', '/js/s13.js', '/js/s14.js', '/js/s15.js', '/js/s16.js', '/js/s17.js', '/js/s18.js', '/js/s19.js', '/js/s20.js', '/js/s21.js', '/js/s22.js', '/js/s23.js', '/js/s12.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const o = new URL(r.url).origin;
  if (FONTS.includes(o)) { // polices : cache d'abord, pour marcher hors ligne
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); return res; })));
    return;
  }
  if (o !== location.origin) return;
  if (r.mode === 'navigate') {
    // page : réseau d'abord pour recevoir les mises à jour, cache si hors ligne
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put('/', c)); return res; })
      .catch(() => caches.match('/').then(m => m || caches.match('/index.html'))));
    return;
  }
  // fichiers de l'app : réseau d'abord (toujours la dernière version), cache si hors ligne
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); } return res; }).catch(() => caches.match(r)));
});
