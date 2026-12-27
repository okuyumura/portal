// 奥湯村ポータル 入口ページ用（アプリとして入れるために必要な最小限のしくみ）
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<meta charset="utf-8"><p style="font-family:sans-serif;padding:24px">インターネットにつながっていません。つながってから、もう一度開いてください。</p>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
