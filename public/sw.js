const CACHE_NAME = 'cyberapp-v2';
const STATIC_ASSETS = [
    '/',
    '/play',
    '/theory',
    '/play/simulator',
    '/play/web-inspector',
    '/shop',
    '/tools/checklist',
    '/tools/password-check',
    '/emergency',
    '/certificate',
    '/teacher',
    '/manifest.webmanifest',
    '/icon'
];

// Instalación: cachear rutas principales
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(STATIC_ASSETS);
        })
    );
    self.skipWaiting();
});

// Activación: limpiar versiones antiguas de caché
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
            )
        )
    );
    self.clients.claim();
});

// Intercepción de peticiones (Soporte Offline real)
self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;

    event.respondWith(
        fetch(event.request)
            .then((networkResponse) => {
                const clonedResponse = networkResponse.clone();
                caches.open(CACHE_NAME).then((cache) => {
                    cache.put(event.request, clonedResponse);
                });
                return networkResponse;
            })
            .catch(() => {
                return caches.match(event.request).then((cachedResponse) => {
                    return cachedResponse || caches.match('/play');
                });
            })
    );
});