// NFC AI Beads - Service Worker
const CACHE_NAME = 'nfc-beads-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/manifest.json'
];

// 安装事件
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Caching app assets');
        return cache.addAll(ASSETS);
      })
      .then(() => self.skipWaiting())
  );
});

// 激活事件
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME)
          .map(name => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

// 拦截请求
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // 返回缓存或网络
        return response || fetch(event.request)
          .then(fetchResponse => {
            // 缓存新的资源
            return caches.open(CACHE_NAME)
              .then(cache => {
                // 只缓存 GET 请求
                if (event.request.method === 'GET' && fetchResponse.ok) {
                  cache.put(event.request, fetchResponse.clone());
                }
                return fetchResponse;
              });
          });
      })
      .catch(() => {
        // 离线返回首页
        return caches.match('/index.html');
      })
  );
});

// 推送通知 (预留)
self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : {};
  const title = data.title || '智能珠子';
  const options = {
    body: data.body || '欢迎回来',
    icon: '/assets/images/icon-192.png',
    badge: '/assets/images/icon-72.png'
  };
  event.waitUntil(self.registration.showNotification(title, options));
});