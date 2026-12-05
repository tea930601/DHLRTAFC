const prefix = "danhai-clock-trial:" + self.registration.scope + ":";
const cacheName = prefix + "1";
const assets = ["./", "./index.html", "./danhai-clock.html", "./timetable-data.js?v=202610v3",
  "./timetable-data.js", "./manifest.webmanifest", "./icon.svg", "./icon-192.png",
  "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET" || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    try {
      const result = await fetch(event.request);
      if (result.ok) await cache.put(event.request, result.clone());
      return result;
    } catch (error) {
      const saved = await cache.match(event.request, { ignoreSearch: true });
      if (saved) return saved;
      throw error;
    }
  })());
});
