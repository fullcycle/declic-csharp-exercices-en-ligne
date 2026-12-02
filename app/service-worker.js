'use strict';
const VERSION = 'csharp-exercices-ed3517dadaff3851';
const CACHE = 'declic-csharp-' + VERSION;
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(['./', './index.html', './mobile.css', './mobile.js', './browser-bridge.js'])).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('message', event => {
  if (event.data?.type !== 'CACHE_ALL') return;
  event.waitUntil((async () => {
    try {
      const response = await fetch(new URL('offline-files.json', self.registration.scope)); if (!response.ok) throw Error('Liste des fichiers absente.');
      const files = await response.json(), cache = await caches.open(CACHE); let done = 0;
      for (const file of files) { const url = new URL(file, self.registration.scope); if (url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) throw Error('Chemin de ressource refusé.'); const previous = await cache.match(url); if (!previous) { const result = await fetch(url); if (!result.ok) throw Error(file + ' : ' + result.status); await cache.put(url, result); } done++; if (done % 10 === 0 || done === files.length) event.source?.postMessage({ type: 'CACHE_PROGRESS', done, total: files.length }); }
      event.source?.postMessage({ type: 'CACHE_READY' });
    } catch (error) { event.source?.postMessage({ type: 'CACHE_ERROR', error: error.message }); }
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== location.origin) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(event.request); if (cached) return cached;
    const response = await fetch(event.request); if (response.ok) await cache.put(event.request, response.clone()); return response;
  }));
});
