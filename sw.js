// Each release owns its own city cache. Scope the prefix so two games on
// the same origin cannot evict one another's offline data.
const root = self.registration.scope;
const prefix = 'zahma:' + root + ':';
const version = prefix + (new URL(self.location.href).searchParams.get('v') || '0');
function asset(url) {
  return (
    url.startsWith(root) &&
    /^(assets\/[^/?]+|map\/(?:city\.json|names\.json|main\.bin|-?\d+_-?\d+\.bin)|icon-[0-9]+\.png|icon\.svg|manifest\.webmanifest)$/.test(
      url.slice(root.length),
    )
  );
}
async function remember(cache, request) {
  const hit = await cache.match(request, { ignoreVary: true });
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok && !response.headers.get('content-type')?.includes('text/html')) {
    try {
      await cache.put(request, response.clone());
    } catch {
      /* Keep playing if storage is full. */
    }
  }
  return response;
}
self.addEventListener('install', e =>
  e.waitUntil(
    (async () => {
      const cache = await caches.open(version);
      await cache.add(new Request(root, { cache: 'reload' }));
      await self.skipWaiting();
    })(),
  ),
);
self.addEventListener('activate', e =>
  e.waitUntil(
    (async () => {
      await self.clients.claim();
      for (const name of await caches.keys()) if (name.startsWith(prefix) && name !== version) await caches.delete(name);
    })(),
  ),
);
// Also save requests made before this first install took control. The worker
// and web fonts load during startup, and must survive the first offline reload.
self.addEventListener('message', e => {
  if (!Array.isArray(e.data?.warm)) return;
  e.waitUntil(
    (async () => {
      const cache = await caches.open(version);
      const urls = [...new Set(e.data.warm.filter(u => typeof u === 'string' && asset(u)))];
      for (const url of urls) await remember(cache, url).catch(() => {});
    })(),
  );
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(root)) return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(async r => {
          if (r.ok) return r;
          return (await (await caches.open(version)).match(root)) || r;
        })
        .catch(async () => (await (await caches.open(version)).match(root)) || Response.error()),
    );
  } else if (asset(req.url)) {
    e.respondWith(caches.open(version).then(cache => remember(cache, req)));
  }
});
