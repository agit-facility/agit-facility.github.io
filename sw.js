/* 휴대폰 알림 표시 전용. 화면 파일은 저장하지 않으므로 앱 업데이트에 영향이 없다. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data.json(); } catch (x) {}
  var n = d.notification || {};
  e.waitUntil(Promise.all([
    self.registration.showNotification(n.title || '시설팀 알림', { body: n.body || '앱에서 확인해 주세요.', icon: 'assets/brand/agit-192.png', tag: n.tag, lang: 'ko' }),
    self.clients.matchAll({ type: 'window' }).then(function (l) { l.forEach(function (c) { c.postMessage('push'); }); })
  ]));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(function (l) { return l.length ? l[0].focus() : self.clients.openWindow('./'); }));
});
