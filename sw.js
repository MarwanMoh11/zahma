// Streets you have driven keep working offline. App files: cache first by hashed name; map tiles: cache as you go.
// Every build registers sw.js with its own ?v=, so a new release starts a fresh cache and old map tiles never mix with new ones.
const V = 'zahma-' + (new URL(self.location.href).searchParams.get('v') || '0');
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const page = e.request.mode === 'navigate';
  e.respondWith(caches.open(V).then(async c => {
    if (!page) { const hit = await c.match(e.request); if (hit) return hit; }
    try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; }
    catch (err) { const hit = await c.match(e.request, { ignoreSearch: page }); if (hit) return hit; throw err; }
  }));
});
