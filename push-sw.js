// 이음 푸시 알림용 서비스 워커 (앱을 닫아도 알림을 받아 보여줘요)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

// GitHub Pages 하위 경로(/ieum-web/)에서도 아이콘·열기 주소가 맞도록
// 자기 등록 범위(scope) 기준으로 주소를 만들어요.
const scopeUrl = (path) => new URL(path, self.registration.scope).href;

self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { title: '이음', body: event.data ? event.data.text() : '' };
  }
  const title = data.title || '이음';
  event.waitUntil(
    self.registration.showNotification(title, {
      body: data.body || '',
      icon: scopeUrl('icons/Icon-192.png'),
      badge: scopeUrl('favicon.png'),
      data: { url: data.url || self.registration.scope },
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || self.registration.scope;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if ('focus' in c) return c.focus();
      }
      return self.clients.openWindow(target);
    })
  );
});
