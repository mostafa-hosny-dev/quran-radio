const VERSION = 'qr-v3';
const CACHE = 'quran-radio-' + VERSION;

self.addEventListener('install', function () {
    self.skipWaiting();
});

self.addEventListener('activate', function (e) {
    e.waitUntil((async function () {
        const keys = await caches.keys();
        await Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', function (e) {
    const req = e.request;
    if (req.method !== 'GET') return;
    if (req.mode !== 'navigate') return;
    e.respondWith((async function () {
        try {
            const fresh = await fetch(req, { cache: 'no-store' });
            const cache = await caches.open(CACHE);
            cache.put(req, fresh.clone());
            return fresh;
        } catch (err) {
            const cache = await caches.open(CACHE);
            const hit = (await cache.match(req)) || (await cache.match('index.html')) || (await cache.match('./'));
            return hit || Response.error();
        }
    })());
});
