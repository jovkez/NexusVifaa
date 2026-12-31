// Change VERSION whenever any app file changes, so installed apps pick up the update.
const VERSION = 'nv-app-2';
const SHELL = ['./', 'app.css', 'app.js', 'hours.js', 'manifest.webmanifest', 'fonts/baloo.woff2', 'fonts/nunito.woff2', 'icons/icon-192.png',
  ...['hero', 'viatu', 'vesti', 'tepu', 'alama', 'seals', 'gaskets', 'pampu', 'matofali', 'kokoto', 'mchanga', 'saruji', 'nondo', 'rangi', 'mifereji', 'matengenezo', 'sampuli'].map(n => `img/${n}.jpg`)];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('nv-app-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') {
    // The page itself: newest version when online, saved copy when not.
    e.respondWith(fetch(request).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(request, { ignoreSearch: true }).then(hit => hit || fetch(request)));
});
