var CACHE_NAME = 'edumaster-cache-v8.95';

var ASSETS_TO_CACHE = [
    './',
    './index.html',
    './arena.html',
    './exam.html',
    './snote.html',
    './roadmap.html',
    './mall.html',
    './manifest.json',
    './icon-192.png',
    './icon-512.png',
    './assets/ios12-fallback.css',
    './assets/core-firebase.js',
    './assets/core-ai.js',
    './assets/core-navbar.js',
    './assets/mall-catalog.js',
    './assets/roaming-pet.js',
    './assets/student-card.js',
    './assets/mall-arcade-v2.js',
    './assets/mindmap-render.js',
    './assets/ai-tutor.js'
];

self.addEventListener('install', function(event) {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then(function(cache) {
            // Bỏ qua HTTP cache trình duyệt khi cài SW mới; nếu 1 tệp lẻ thiếu cũng không làm gãy quá trình cài đặt
            return Promise.all(
                ASSETS_TO_CACHE.map(function(assetUrl) {
                    var req;
                    try {
                        req = new Request(assetUrl, { cache: 'reload' });
                    } catch (e) {
                        req = assetUrl;
                    }
                    return cache.add(req).catch(function() {});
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

self.addEventListener('message', function(event) {
    if (event && event.data && (event.data === 'SKIP_WAITING' || event.data.type === 'SKIP_WAITING')) {
        self.skipWaiting();
    }
});

self.addEventListener('fetch', function(event) {
    // 1. Chỉ xử lý lệnh GET (bỏ qua POST lên Worker, Vercel Edge, GAS, API)
    if (event.request.method !== 'GET') return;

    // 1b. Miễn trừ các yêu cầu Range (HTTP 206 Partial Content) để bảo toàn stream nhạc/video trên Safari iOS 12
    if (event.request.headers && event.request.headers.get('range')) return;

    var url;
    try {
        url = new URL(event.request.url);
    } catch (e) {
        return;
    }

    // 2. Chỉ cache tài nguyên nội bộ cùng tên miền (tự động miễn trừ firebasedatabase.app,
    //    vercel.app, workers.dev, script.google.com, jsdelivr, tailwindcss, googleusercontent, githubusercontent)
    if (url.origin !== self.location.origin) return;

    // 3. Loại trừ chính sw.js, trang quản trị admin.html, kho đề thi động data_arena/, data_exam/ và file âm thanh/video
    if (
        /\/sw\.js$/i.test(url.pathname) ||
        url.pathname.indexOf('admin.html') !== -1 ||
        url.pathname.indexOf('data_arena/') !== -1 ||
        url.pathname.indexOf('data_exam/') !== -1 ||
        /\.(mp3|wav|ogg|m4a|mp4|webm)$/i.test(url.pathname)
    ) {
        return;
    }

    // 4. Chiến lược Network First, Fallback to Cache (hỗ trợ cả link kèm tham số ?room=... hoặc ?v=...)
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
                }).then(function(matched) {
                    if (matched) return matched;
                    if (event.request.mode === 'navigate') {
                        return caches.match('./index.html');
                    }
                    return new Response('', { status: 503, statusText: 'Offline' });
                });
            })
    );
});
