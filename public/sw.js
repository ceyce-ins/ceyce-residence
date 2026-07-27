const VERSION = 'ceyce-v2';
const PRECACHE = `${VERSION}-precache`;
const PAGES = `${VERSION}-pages`;
const ASSETS = `${VERSION}-assets`;
const CORE = [
  '/',
  '/offline.html',
  '/manifest.webmanifest',
  '/favicon.svg',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/apple-touch-icon.png',
  '/images/logo.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(PRECACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => ![PRECACHE, PAGES, ASSETS].includes(key)).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    const networkResult = fetch(request).then(response => ({
      response,
      responseForCache: response.ok ? response.clone() : null
    }));

    event.waitUntil(
      networkResult
        .then(({ responseForCache }) => responseForCache
          ? caches.open(PAGES).then(cache => cache.put(request, responseForCache))
          : undefined)
        .catch(() => undefined)
    );

    event.respondWith(
      networkResult
        .then(({ response }) => response)
        .catch(async () => (await caches.match(request)) || (await caches.match('/offline.html')) || Response.error())
    );
    return;
  }

  if (['style', 'script', 'image', 'font'].includes(request.destination)) {
    const assetResult = caches.match(request).then(async cached => {
      if (cached) return { response: cached, responseForCache: null };
      const response = await fetch(request);
      return {
        response,
        responseForCache: response.ok ? response.clone() : null
      };
    });

    event.waitUntil(
      assetResult
        .then(({ responseForCache }) => responseForCache
          ? caches.open(ASSETS).then(cache => cache.put(request, responseForCache))
          : undefined)
        .catch(() => undefined)
    );

    event.respondWith(
      assetResult.then(({ response }) => response)
    );
  }
});
