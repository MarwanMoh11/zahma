self.build = {"map":"9483a84cc0858adc1592","assets":["assets/ahwa-C69WN609.css","assets/ahwa-CttevKJS.js","assets/album-QIUqecWz.js","assets/audio-Vjxa381n.js","assets/baker.worker-D-mZA-8V.js","assets/business-D5pViEDR.js","assets/cityScreen-B02XcHK_.css","assets/cityScreen-BDDBwrsf.js","assets/driver-VCSUor0r.js","assets/exitTaxi-qyhs71pl.js","assets/homeEditor-C5dWSyw0.js","assets/homeEditor-CYeLvmh5.css","assets/index-DOALGzZe.js","assets/index-q42VyeLA.css","assets/landmarks-CL78CAIM.js","assets/main-BcWc92Em.css","assets/main-DA5Op7nR.js","assets/rakkas-arabic-400-normal-DsBHlFNZ.woff2","assets/rakkas-latin-400-normal-DI7vejcc.woff2","assets/readex-pro-arabic-wght-normal-LoHbcz4b.woff2","assets/readex-pro-latin-wght-normal-_T8xJVRT.woff2","assets/showroom-C9Gy3rIh.css","assets/showroom-DEYAhx2P.js","assets/signs.worker-CqLSekil.js","assets/simulation-D68V2Luy.js","assets/streetSearch-B4SOEe6y.js","assets/three-B9zfUNLt.js","assets/three-core-F50c0Emm.js","assets/visit-Be68ji51.js","assets/walk-Ba_QJBmn.js","assets/walkcontrols-DTgkEqhD.css","assets/walkcontrols-DVivcWwe.js","assets/worker-D6e4c0tC.js"]};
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

// The city directory and intercity graph are small and always stay put.
// Limit streamed data separately, including satellite layers. Cache.keys
// preserves insertion order across restarts. Prefer recently read streets
// during a drive, and serialize admission so concurrent misses share a cap.
const tileLimit = 384;
const tile = url => url.startsWith(root + 'map/') && /\/-?\d+_-?\d+(?:\.[a-z])?\.bin$/.test(url);
let streets;
let writing = Promise.resolve();
async function trim(cache, capacity) {
  if (!streets) streets = new Set((await cache.keys()).map(r => r.url).filter(tile));
  while (streets.size > capacity) {
    const oldest = streets.values().next().value;
    await cache.delete(oldest, { ignoreVary: true });
    streets.delete(oldest);
  }
}
function persist(cache, request, url, response) {
  if (!tile(url)) return cache.put(request, response);
  const write = async () => {
    if ((await response.clone().blob()).size > 96 * 1024) return;
    await trim(cache, tileLimit - 1);
    try {
      await cache.put(request, response);
    } catch (error) {
      if (error.name !== 'QuotaExceededError') throw error;
      await trim(cache, Math.floor(streets.size / 2));
      await cache.put(request, response);
    }
    streets.add(url);
  };
  writing = writing.then(write, write);
  return writing;
}

// The graph and mesh worker can ask for the same tile together. Share
// misses but allow the first consumer to decode before cache.put finishes.
const pending = new Map();
async function remember(cache, request, event) {
  const url = typeof request === 'string' ? request : request.url;
  const active = pending.get(url);
  if (active) await active;
  const hit = await lookup(cache, request);
  if (hit) {
    if (streets?.delete(url)) streets.add(url);
    return hit;
  }
  if (pending.has(url)) return remember(cache, request, event);
  const network = fetch(request, event ? undefined : { cache: 'force-cache' }).then(response => {
    // A static host may serve index.html with status 200 for missing assets.
    if (response.status !== 200 || response.headers.get('content-type')?.includes('text/html'))
      throw new Error('Missing game asset');
    return response;
  });
  const saved = network
    .then(response => persist(cache, request, url, response.clone()))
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
      await remember(await caches.open(mapVersion), root + 'map/city.json');
      await self.skipWaiting();
    })(),
  ),
);
self.addEventListener('activate', e =>
  e.waitUntil(
    (async () => {
      const map = await caches.open(mapVersion);
      await trim(map, tileLimit);
      // Keep one fallback shell until the new client confirms a warm start.
      // Also clean up interrupted installations that never posted a warm list.
      const keys = await caches.keys();
      for (const [scope, keep] of [
        [prefix, version],
        [mapPrefix, mapVersion],
      ]) {
        for (const name of keys.filter(k => k.startsWith(scope) && k !== keep).slice(0, -1)) await caches.delete(name);
      }
      await self.clients.claim();
    })(),
  ),
);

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
