const CACHE_NAME = 'edumaster-cache-v6.2';

const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './arena.html',
    './exam.html',
    './snote.html',
    './roadmap.html',
    './manifest.json',
    './icon-192.png',
    './icon-512.png',
    './assets/ios12-fallback.css',
    './assets/core-firebase.js',
    './assets/core-ai.js'
];

self.addEventListener('install', (event) => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

self.addEventListener('fetch', (event) => {
    if (
        event.request.url.includes('admin.html') ||
        event.request.url.includes('firestore') ||
        event.request.url.includes('firebaseio') ||
        event.request.url.includes('script.google.com') ||
        event.request.url.includes('workers.dev') ||
        event.request.url.includes('cdn.jsdelivr.net') ||
        event.request.url.includes('cdn.tailwindcss.com') ||
        event.request.url.includes('data_arena/')
    ) {
        return;
    }

    event.respondWith(
        fetch(event.request)
            .then((networkResponse) => {
                if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
                    const responseToCache = networkResponse.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, responseToCache);
                    });
                }
                return networkResponse;
            })
            .catch(() => {
                return caches.match(event.request);
            })
    );
});
