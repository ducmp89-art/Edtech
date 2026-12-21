const CACHE_NAME = 'edumaster-cache-v8.26';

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
    './assets/core-ai.js',
    './assets/core-navbar.js'
];

self.addEventListener('install', function(event) {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then(function(cache) {
            // Nạp từng tệp độc lập: nếu 1 ảnh icon thiếu cũng không làm gãy cài đặt Service Worker
            return Promise.all(
                ASSETS_TO_CACHE.map(function(assetUrl) {
                    return cache.add(assetUrl).catch(function() {});
                })
            );
        })
    );
});

self.addEventListener('activate', function(event) {
    event.waitUntil(
        Promise.all([
            self.clients.claim(),
            caches.keys().then(function(cacheNames) {
                return Promise.all(
                    cacheNames.map(function(cacheName) {
                        if (cacheName !== CACHE_NAME) {
                            return caches.delete(cacheName);
                        }
                    })
                );
            })
        ])
    );
});

self.addEventListener('fetch', function(event) {
    // 1. Chỉ xử lý lệnh GET (bỏ qua hoàn toàn POST lên Worker, GAS, API)
    if (event.request.method !== 'GET') return;

    // 1b. Miễn trừ tuyệt đối các yêu cầu Range (HTTP 206 Partial Content) để không làm hỏng stream nhạc/video trên Safari iOS 12
    if (event.request.headers && event.request.headers.get('range')) return;

    var url;
    try {
        url = new URL(event.request.url);
    } catch (e) {
        return;
    }

    // 2. Chỉ cache tài nguyên nội bộ cùng tên miền (tự động miễn trừ 100% cho firebasedatabase.app,
    //    firebaseio, workers.dev, script.google.com, jsdelivr, tailwindcss, googleusercontent, githubusercontent)
    if (url.origin !== self.location.origin) return;

    // 3. Loại trừ trang quản trị admin.html, kho đề thi động data_arena/, data_exam/ và các file âm thanh/video
    if (
        url.pathname.indexOf('admin.html') !== -1 ||
        url.pathname.indexOf('data_arena/') !== -1 ||
        url.pathname.indexOf('data_exam/') !== -1 ||
        /\.(mp3|wav|ogg|m4a|mp4|webm)$/i.test(url.pathname)
    ) {
        return;
    }

    // 4. Chiến lược Network First, Fallback to Cache (hỗ trợ cả link kèm tham số ?room=...)
    event.respondWith(
        fetch(event.request)
            .then(function(networkResponse) {
                if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
                    var responseToCache = networkResponse.clone();
                    caches.open(CACHE_NAME).then(function(cache) {
                        cache.put(event.request, responseToCache);
                    });
                }
                return networkResponse;
            })
            .catch(function() {
                return caches.match(event.request).then(function(exactMatch) {
                    if (exactMatch) return exactMatch;
                    return caches.match(event.request, { ignoreSearch: true });
                });
            })
    );
});
