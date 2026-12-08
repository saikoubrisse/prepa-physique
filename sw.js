// Toujours charger la dernière version de l'app (réseau d'abord, copie locale si hors ligne)
const CACHE = 'prepa-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if (!isPage) return;
  e.respondWith(
    fetch(req, { cache: 'no-store' }).then(r => {
      if (r && r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put('./', c)); }
      return r;
    }).catch(() => caches.open(CACHE).then(k => k.match('./')).then(r => r || Response.error()))
  );
});
