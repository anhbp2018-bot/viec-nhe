// Bản 1.6.0-rc19 (thông báo đẩy). Giúp Android nhận trang là ứng dụng cài được, và hiện thông báo khi có việc mới. Không lưu dữ liệu nào.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:Arial;padding:40px;text-align:center;color:#880E4F"><h2>Mất kết nối mạng</h2><p>Kiểm tra mạng rồi mở lại app.</p></body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
// Thông báo đẩy (1.6.0-rc11): máy chủ chỉ báo "có tin", không gửi nội dung việc; mở app để xem chi tiết.
self.addEventListener('push', function (e) {
  var body = 'Có việc mới hoặc cập nhật liên quan đến bạn. Bấm để mở thẳng việc đó.';
  e.waitUntil(self.registration.showNotification('Việc nhẹ - Lương cao', {
    body: body, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'vnlc', renotify: true,
    vibrate: [250, 120, 250, 120, 400], requireInteraction: false
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    // 1.6.0-rc19: app đang mở thì báo app mở thẳng việc vừa báo; app đang đóng thì mở app kèm dấu p=1 để app tự mở việc đó.
    for (var i = 0; i < list.length; i++) { var c = list[i]; if ('focus' in c) { try { c.postMessage({ vnlc: 'pushClick' }); } catch (er) { } return c.focus(); } }
    return self.clients.openWindow ? self.clients.openWindow('./?p=1') : null;
  }));
});
