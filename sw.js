// Bản 1.3 (biểu tượng mới). Giúp Android nhận trang là ứng dụng cài được. Không lưu dữ liệu nào.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:Arial;padding:40px;text-align:center;color:#880E4F"><h2>Mất kết nối mạng</h2><p>Kiểm tra mạng rồi mở lại app.</p></body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
