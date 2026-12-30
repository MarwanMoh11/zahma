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
// The road graph and mesh worker can ask for the same tile together.
// Share a miss, but let the first consumer decode while CacheStorage writes.
const pending = new Map();
async function remember(cache, request, event) {
  const url = typeof request === 'string' ? request : request.url;
  const active = pending.get(url);
  if (active) await active;
  const hit = await cache.match(request, { ignoreVary: true });
  if (hit) return hit;
  if (pending.has(url)) return remember(cache, request, event);
  const network = fetch(request);
  const saved = network
    .then(response => {
      if (response.ok && !response.headers.get('content-type')?.includes('text/html')) {
        return cache.put(request, response.clone());
      }
    })
    .catch(() => {
      // A quota or network error must not poison the next request.
    })
    .finally(() => pending.delete(url));
  pending.set(url, saved);
  if (event) event.waitUntil(saved);
  else await saved;
  return network;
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
      // Keep the most recent playable shell until its replacement finishes
      // warming. A new controller can claim a tab in the middle of a ride.
      const older = (await caches.keys()).filter(name => name.startsWith(prefix) && name !== version);
      for (const name of older.slice(1)) await caches.delete(name);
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
      let complete = urls.length > 0;
      for (const url of urls) {
        const response = await remember(cache, url).catch(() => null);
        if (!response?.ok || !(await cache.match(url, { ignoreVary: true }))) complete = false;
      }
      if (complete && self.registration.active?.scriptURL === self.location.href)
        for (const name of await caches.keys()) if (name.startsWith(prefix) && name !== version) await caches.delete(name);
    })(),
  );
});
// On a failed fetch only, use the old shell and its own matching assets.
async function fallback(request) {
  for (const name of await caches.keys()) {
    if (!name.startsWith(prefix) || name === version) continue;
    const hit = await (await caches.open(name)).match(request, { ignoreVary: true });
    if (hit) return hit;
  }
  return (await (await caches.open(version)).match(request, { ignoreVary: true })) || Response.error();
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(root)) return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(async r => {
          if (r.ok) return r;
          return fallback(root);
        })
        .catch(() => fallback(root)),
    );
  } else if (asset(req.url)) {
    e.respondWith(
      caches
        .open(version)
        .then(
          cache => remember(cache, req, e),
          () => fetch(req),
        )
        .catch(() => fallback(req)),
    );
  }
});
