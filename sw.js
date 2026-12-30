// The game lives at another address now. This worker only clears up after itself.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('zahma')) await caches.delete(k);
  await self.registration.unregister();
})()));
