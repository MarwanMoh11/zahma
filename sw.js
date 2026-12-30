self.build = {"map":"0cfe2d08a3ccf2dc68fc","assets":["assets/audio-BkDCLmUt.js","assets/baker.worker-DmrJ036G.js","assets/business-D2CH4QdG.js","assets/index-BhtpVsRx.js","assets/index-wvAvmYA5.css","assets/rakkas-arabic-400-normal-DsBHlFNZ.woff2","assets/rakkas-latin-400-normal-DI7vejcc.woff2","assets/readex-pro-arabic-wght-normal-LoHbcz4b.woff2","assets/readex-pro-latin-wght-normal-_T8xJVRT.woff2","assets/save-DwdGz0Jc.js","assets/streetSearch-ecAKfD6H.js","assets/three-B9zfUNLt.js","assets/three-core-F50c0Emm.js","assets/visit-COjlqpEQ.js","assets/worker-B96LTRQn.js"]};
// Scope both caches to this installation. Reuse visited streets between
// releases only when Vite verified the complete map is byte-identical.
const root = self.registration.scope;
const prefix = 'zahma:' + root + ':';
const version = prefix + (new URL(self.location.href).searchParams.get('v') || '0');
const mapPrefix = 'zahma-map:' + root + ':';
const mapVersion = mapPrefix + (self.build?.map || version);
function asset(url) {
  return (
    url.startsWith(root) &&
    /^(assets\/[^/?]+|map\/(?:city\.json|names\.json|main\.bin|-?\d+_-?\d+(?:\.[a-z])?\.bin)|icon-[0-9]+\.png|icon\.svg|manifest\.webmanifest)$/.test(
      url.slice(root.length),
    )
  );
}
const bucket = url => (url.startsWith(root + 'map/') ? mapVersion : version);
const lookup = (cache, request) => cache.match(request, { ignoreVary: true });

// The graph and mesh worker can ask for the same tile together. Share
// misses but allow the first consumer to decode before cache.put finishes.
const pending = new Map();
async function remember(cache, request, event) {
  const url = typeof request === 'string' ? request : request.url;
  const active = pending.get(url);
  if (active) await active;
  const hit = await lookup(cache, request);
  if (hit) return hit;
  if (pending.has(url)) return remember(cache, request, event);
  const network = fetch(request, event ? undefined : { cache: 'force-cache' }).then(response => {
    // A static host may serve index.html with status 200 for missing assets.
    if (response.status !== 200 || response.headers.get('content-type')?.includes('text/html'))
      throw new Error('Missing game asset');
    return response;
  });
  const saved = network
    .then(response => cache.put(request, response.clone()))
    .catch(() => {})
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
      // Include module workers and both languages even if the browser has
      // omitted resource timing entries. Never activate half an app shell.
      await Promise.all(
        (self.build?.assets ?? []).map(async file => {
          const url = root + file;
          await remember(cache, url);
          if (!(await lookup(cache, url))) throw new Error('Shell cache unavailable');
        }),
      );
      await self.skipWaiting();
    })(),
  ),
);
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Backfill first-visit requests made before clients.claim(). Keep the last
// working version during a failed update or a controller change mid-drive.
self.addEventListener('message', e => {
  if (!Array.isArray(e.data?.warm)) return;
  e.waitUntil(
    (async () => {
      const urls = [...new Set(e.data.warm.filter(u => typeof u === 'string' && asset(u)))];
      if (!urls.includes(root + 'map/city.json')) urls.unshift(root + 'map/city.json');
      const shell = await caches.open(version);
      const map = await caches.open(mapVersion);
      let complete = true;
      const next = async () => {
        while (urls.length) {
          const url = urls.shift();
          const cache = bucket(url) === mapVersion ? map : shell;
          await remember(cache, url).catch(() => null);
          if (!(await lookup(cache, url))) complete = false;
        }
      };
      await Promise.all([next(), next(), next()]);
      if (complete && self.registration.active?.scriptURL === self.location.href) {
        for (const name of await caches.keys())
          if ((name.startsWith(prefix) && name !== version) || (name.startsWith(mapPrefix) && name !== mapVersion))
            await caches.delete(name);
      }
    })(),
  );
});

async function fallback(request) {
  const url = typeof request === 'string' ? request : request.url;
  const hit = await lookup(await caches.open(bucket(url)), request);
  if (hit) return hit;
  // A previous shell may still be running. Never mix two map formats.
  if (bucket(url) !== mapVersion)
    for (const name of await caches.keys()) {
      if (!name.startsWith(prefix) || name === version) continue;
      const old = await lookup(await caches.open(name), request);
      if (old) return old;
    }
  return Response.error();
}
async function navigate(req) {
  // Check for updates online, with a deadline on flaky connections.
  const network = fetch(req).catch(() => null);
  let timer;
  const response = await Promise.race([network, new Promise(resolve => (timer = setTimeout(resolve, 1600)))]);
  clearTimeout(timer);
  if (response?.ok) return response;
  const cached = await fallback(root).catch(() => null);
  return cached?.ok ? cached : (await network) || Response.error();
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(root)) return;
  if (req.mode === 'navigate') e.respondWith(navigate(req));
  else if (asset(req.url))
    e.respondWith(
      caches
        .open(bucket(req.url))
        .then(
          cache => remember(cache, req, e),
          () => fetch(req),
        )
        .catch(() => fallback(req)),
    );
});
