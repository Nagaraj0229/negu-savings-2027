'use strict';
// Bump VERSION after changing the app shell so all cached assets update together.
const VERSION = 'v1';
const scope = self.registration.scope;
const prefix = 'negu-savings-shell:' + scope + ':';
const CACHE = prefix + VERSION;
const url = path => new URL(path, scope).href;
const APP = url('./index.html');
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icons/apple-touch-icon.png', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png'].map(url);
const KNOWN = new Set(ASSETS);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS.map(path => new Request(path, {cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await Promise.all((await caches.keys()).filter(key => key.startsWith(prefix) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const target = new URL(request.url);
  if (target.origin !== new URL(scope).origin || !target.href.startsWith(scope)) return;
  if (request.mode === 'navigate' && (target.pathname === new URL(scope).pathname || target.pathname === new URL(APP).pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      // The versioned shell is still usable even when the network hangs or is absent.
      const cached = await cache.match(APP);
      if (cached) return cached;
      return fetch(request);
    })());
    return;
  }
  if (!KNOWN.has(request.url)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(request)) || fetch(request);
  })());
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil((async () => {
    const clients = await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const existing = clients.find(client => client.url.startsWith(scope));
    if(existing) return existing.focus();
    return self.clients.openWindow(scope);
  })());
});
