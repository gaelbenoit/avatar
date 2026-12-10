// Service worker : garde l'appli et le détecteur de visage sur le téléphone pour fonctionner sans Internet.
const CACHE = 'avatar-v7';
const SHELL = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'avatars/gamer.png'];
const MP = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/';
const HEAVY = [
  MP + 'vision_bundle.mjs',
  MP + 'wasm/vision_wasm_internal.js',
  MP + 'wasm/vision_wasm_internal.wasm',
  'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task'
];
const isHeavy = url => url.startsWith(MP) || url.startsWith('https://storage.googleapis.com/mediapipe-models/');

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })));
    // Fichiers lourds : au mieux maintenant, sinon ils seront gardés au premier usage
    await Promise.allSettled(HEAVY.map(async u => { if (!(await caches.match(u))) { const r = await fetch(u, { mode: 'cors' }); if (r.ok) await c.put(u, r); } }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keep = await caches.open(CACHE);
    for (const k of await caches.keys()) {
      if (k === CACHE) continue;
      // On récupère les fichiers lourds de l'ancien cache plutôt que de les retélécharger
      const old = await caches.open(k);
      for (const req of await old.keys()) if (isHeavy(req.url) && !(await keep.match(req))) await keep.put(req, await old.match(req));
      await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = req.url;
  if (isHeavy(url)) {
    // Bibliothèque et modèle (versions figées) : d'abord le cache
    e.respondWith((async () => {
      const hit = await caches.match(req, { ignoreVary: true });
      if (hit) return hit;
      const r = await fetch(req);
      if (r.ok || r.type === 'opaque') (await caches.open(CACHE)).put(req, r.clone());
      return r;
    })());
  } else if (new URL(url).origin === location.origin) {
    // Appli : d'abord le réseau (pour avoir les mises à jour), le cache si pas de connexion
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      const cached = () => c.match(req, { ignoreSearch: true }).then(r => r || (req.mode === 'navigate' ? c.match('./') : undefined));
      try {
        // cache: 'no-cache' : on revalide toujours auprès du serveur (sinon le navigateur garde l'ancienne version 10 min)
        const r = await Promise.race([fetch(url, { cache: 'no-cache', credentials: 'same-origin' }), new Promise((_, no) => setTimeout(() => no(new Error('lent')), 4000))]);
        if (r.ok) c.put(req, r.clone());
        return r;
      } catch (err) {
        const hit = await cached();
        if (hit) return hit;
        throw err;
      }
    })());
  }
});
