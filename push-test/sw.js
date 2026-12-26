/* 앱 알림 시험용. /push-test/ 안에서만 동작하며 실제 앱 화면에는 영향이 없다. */
var API = new URL(self.location.href).searchParams.get('u') || '';

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

/** 신호에는 내용이 없다. 알림 문구는 서버에서 받아 오고, 못 받으면 기본 문구를 띄운다. */
function message() {
  var fallback = { title: '앱 알림 시험', body: '알림 도착 · 내용은 받지 못함' };
  var late = new Promise(function (res) { setTimeout(function () { res(fallback); }, 8000); });
  var load = self.registration.pushManager.getSubscription().then(function (s) {
    return fetch(API, { method: 'POST', body: JSON.stringify({ fn: 'message', endpoint: s.endpoint }), credentials: 'omit' });
  }).then(function (r) { return r.json(); })
    .then(function (j) { return j.ok && j.data ? j.data : fallback; })
    .catch(function () { return fallback; });
  return Promise.race([load, late]);
}

self.addEventListener('push', function (e) {
  e.waitUntil(message().then(function (m) {
    return self.registration.showNotification(m.title, { body: m.body, icon: '../assets/brand/agit-192.png', data: { url: './?u=' + encodeURIComponent(API) } });
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(function (list) {
    return list.length ? list[0].focus() : self.clients.openWindow(e.notification.data.url);
  }));
});
