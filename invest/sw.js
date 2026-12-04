// Usul service worker: precaches the whole app for offline use.
// The cache name is derived from version.js, so bumping the version there
// (which changes this worker's imported script) installs a fresh cache.
importScripts('version.js');

var CACHE = 'usul-v' + self.USUL_VERSION + '-' + self.USUL_BUILD;
var ASSETS = [
  './',
  'index.html',
  'version.js',
  'manifest.webmanifest',
  'css/app.css',
  'js/i18n.js',
  'js/store.js',
  'js/content.js',
  'js/art.js',
  'js/speech.js',
  'js/app.js',
  'data/glossary.js',
  'data/categories/01-multifamily.js',
  'data/categories/02-commercial.js',
  'data/categories/03-reits.js',
  'data/categories/04-private-equity.js',
  'data/categories/05-venture.js',
  'data/categories/06-private-credit.js',
  'data/categories/07-underwriting.js',
  'data/categories/08-syndication.js',
  'data/categories/09-funds.js',
  'data/categories/10-valuation.js',
  'data/categories/11-tax-legal.js',
  'data/categories/12-islamic.js',
  'data/categories/13-markets.js',
  'data/categories/14-portfolio.js',
  'fonts/Nunito-var.woff',
  'fonts/NotoSansArabic-var.woff',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    return cache.addAll(ASSETS.map(function (u) { return new Request(u, { cache: 'reload' }); }));
  }));
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('usul-') === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    event.respondWith(caches.match('index.html', { cacheName: CACHE }).then(function (hit) {
      return hit || fetch(req);
    }).catch(function () { return fetch(req); }));
    return;
  }
  event.respondWith(caches.match(req, { cacheName: CACHE, ignoreSearch: true }).then(function (hit) {
    return hit || fetch(req).then(function (res) {
      if (res && res.ok && res.type === 'basic') {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    });
  }));
});
