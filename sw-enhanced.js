/**
 * Service Worker - PWA Enhanced
 * سليم AI - الخدمة العاملة المحسّنة
 */

const CACHE_NAME = 'salim-ai-v1.0';
const urlsToCache = [
  '/',
  '/index.html',
  '/css/style.css',
  '/css/animations-enhanced.css',
  '/js/app-offline.js',
  '/js/app-enhanced.js',
  '/js/salim-avatar.js',
  '/js/salim-avatar-enhanced.js',
  '/js/prayer-times.js',
  '/manifest.json'
];

// تثبيت Service Worker
self.addEventListener('install', (event) => {
  console.log('🔧 Service Worker: التثبيت...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('✅ تم فتح الذاكرة المؤقتة');
        return cache.addAll(urlsToCache).catch(err => {
          console.log('⚠️ بعض الملفات غير موجودة، سيتم تخزينها عند الطلب');
          return Promise.resolve();
        });
      })
      .catch(err => console.error('❌ خطأ في التثبيت:', err))
  );
  self.skipWaiting();
});

// تفعيل Service Worker
self.addEventListener('activate', (event) => {
  console.log('🚀 Service Worker: التفعيل...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('🗑️ حذف الذاكرة القديمة:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// اعتراض الطلبات
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // فقط للطلبات HTTP/HTTPS
  if (!url.protocol.startsWith('http')) {
    return;
  }

  // استراتيجية Cache First مع Network Fallback
  event.respondWith(
    caches.match(request)
      .then((response) => {
        if (response) {
          console.log('📦 من الذاكرة المؤقتة:', request.url);
          return response;
        }

        return fetch(request)
          .then((response) => {
            // تخزين الملفات الناجحة
            if (response.ok) {
              const responseToCache = response.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(request, responseToCache);
              });
            }
            return response;
          })
          .catch((err) => {
            console.log('❌ خطأ في الطلب:', request.url, err);
            
            // إرجاع صفحة offline إذا كانت متاحة
            if (request.mode === 'navigate') {
return caches.match('/index.html');
            }
            
            // إرجاع خطأ
            return new Response('غير متوفر حالياً - Offline', {
              status: 503,
              statusText: 'Service Unavailable',
              headers: new Headers({
                'Content-Type': 'text/plain; charset=utf-8'
              })
            });
          });
      })
      .catch((err) => {
        console.error('❌ خطأ في المعالج:', err);
        return new Response('خطأ في تحميل الصفحة', {
          status: 500,
          statusText: 'Internal Server Error'
        });
      })
  );
});

// معالج الرسائل من التطبيق
self.addEventListener('message', (event) => {
  console.log('📨 رسالة من التطبيق:', event.data);

  if (event.data.type === 'CLEAR_CACHE') {
    caches.delete(CACHE_NAME).then(() => {
      console.log('🗑️ تم مسح الذاكرة المؤقتة');
    });
  }

  if (event.data.type === 'GET_VERSION') {
    event.ports[0].postMessage({ version: '1.0.0' });
  }
});

// معالج الإشعارات
self.addEventListener('push', (event) => {
  console.log('📢 إشعار جديد:', event.data);
  
  const notificationData = event.data ? event.data.json() : {
    title: 'سليم AI',
    body: 'تنبيه جديد',
    icon: '/assets/icon-192.png',
    badge: '/assets/badge-72.png',
    tag: 'salim-notification',
    requireInteraction: true,
    actions: [
      { action: 'open', title: 'فتح' },
      { action: 'close', title: 'إغلاق' }
    ]
  };

  event.waitUntil(
    self.registration.showNotification(notificationData.title, notificationData)
  );
});

// معالج النقر على الإشعار
self.addEventListener('notificationclick', (event) => {
  console.log('👆 تم النقر على الإشعار:', event.action);
  
  event.notification.close();

  event.waitUntil(
    clients.matchAll({ type: 'window' }).then((clientList) => {
      // البحث عن نافذة مفتوحة
      for (const client of clientList) {
        if (client.url === '/' && 'focus' in client) {
          return client.focus();
        }
      }
      
      // فتح نافذة جديدة إذا لم تكن هناك نافذة مفتوحة
      if (clients.openWindow) {
        return clients.openWindow('/');
      }
    })
  );
});

// السماح بالمشاركة
self.addEventListener('share_target', (event) => {
  console.log('📤 تم استقبال مشاركة:', event.data);
  
  event.waitUntil(
    (async () => {
      try {
        // يمكن معالجة البيانات المشاركة هنا
        const response = new Response('تم استقبال المشاركة بنجاح');
        return response;
      } catch (err) {
        console.error('❌ خطأ في معالجة المشاركة:', err);
        return new Response('خطأ في المشاركة', { status: 400 });
      }
    })()
  );
});

console.log('✨ Service Worker محسّن جاهز - سليم AI PWA');
