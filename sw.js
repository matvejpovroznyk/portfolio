
const CACHE_NAME = "portfolio-v2";

const OFFLINE_URL = new URL(
  "./offline.html",
  self.registration.scope
).href;

const OFFLINE_IMAGE = new URL(
  "./assets/offline.svg",
  self.registration.scope
).href;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll([
        OFFLINE_URL,
        OFFLINE_IMAGE
      ]);
    })
  );

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter((key) => key.startsWith("portfolio-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );

      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  if (
    event.request.method !== "GET" ||
    event.request.mode !== "navigate"
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request).catch(async () => {
      return (
        await caches.match(OFFLINE_URL)
      );
    })
  );
});
