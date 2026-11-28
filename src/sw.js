const CACHE_KEY = "offline-page-v2";
const CACHE_FILE_URL = "./offline.html";

self.addEventListener(`install`, event => {
    event.waitUntil(
        (async () => {
            const cache = await caches.open(CACHE_KEY);
            const offlinePageRequest = new Request(
                new URL(CACHE_FILE_URL, self.registration.scope),
                { cache: "reload" }
            );

            await cache.add(offlinePageRequest);
            await self.skipWaiting();
        })()
    )
})

self.addEventListener(`activate`, (e) => {
    e.waitUntil(
        (async () => {
            const cacheKeys = await caches.keys();

            await Promise.all(
                cacheKeys
                    .filter((key) => key.startsWith("offline-page-") && key !== CACHE_KEY)
                    .map((key) => caches.delete(key))
            );

            await self.clients.claim();
        })()
    )
})

self.addEventListener(`fetch`, ((e) => {
    if (e.request.mode !== "navigate") return;

    e.respondWith(
        (async () => {
            try {
                return await fetch(e.request);
            } catch (e) {
                const cache = await caches.open(CACHE_KEY);
                const offlinePage = await cache.match(CACHE_FILE_URL);

                return offlinePage || Response.error();
            }
        })()
    )
}))
