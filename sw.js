// Service worker da casca do app. O sistema em si (Apps Script) sempre vem da rede.
var VERSAO = 'nv-casca-1.4.1';
var CASCA = [
  './', 'index.html', 'offline.html', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSAO).then(function (c) { return c.addAll(CASCA); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (nomes) {
      return Promise.all(nomes.filter(function (n) { return n !== VERSAO; })
        .map(function (n) { return caches.delete(n); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Google: não interfere

  // Página: rede primeiro (pega a URL /exec atualizada), cache e offline como reserva
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (r) {
        var copia = r.clone();
        caches.open(VERSAO).then(function (c) { c.put('index.html', copia); });
        return r;
      }).catch(function () {
        return caches.match('index.html').then(function (r) {
          return r || caches.match('offline.html');
        });
      })
    );
    return;
  }
  // Ícones e demais arquivos da casca: cache primeiro
  e.respondWith(caches.match(req).then(function (r) { return r || fetch(req); }));
});
