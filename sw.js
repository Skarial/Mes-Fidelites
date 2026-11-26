const scope = self.registration.scope;
const cachePrefix = `mes-fidelites:${scope}:`;
const cacheName = `${cachePrefix}v2`;
const appShell = new URL('index.html', scope).href;
const assets = [
  'index.html', 'styles.css', 'app.js', 'storage.js', 'photos.js',
  'manifest.webmanifest', 'icons/launcher-v2-192.png', 'icons/launcher-v2-512.png',
].map((path) => new URL(path, scope).href);

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(assets.map((url) => new Request(url, { cache: 'reload' })))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((name) => name.startsWith(cachePrefix) && name !== cacheName).map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const isAppPage = event.request.mode === 'navigate' && (url.href.split(/[?#]/, 1)[0] === scope || url.href.split(/[?#]/, 1)[0] === appShell);
  if (!isAppPage && !assets.includes(url.href)) return;

  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return (await cache.match(isAppPage ? appShell : event.request)) || fetch(event.request);
  })());
});
