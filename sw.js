/* Explorador Anatômico: guarda o app e os modelos 3D para funcionar sem internet */
const APP = 'anat-app-v1', MOD = 'anat-modelos-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icones/icone-192.png', 'icones/icone-512.png',
  'https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js',
  'https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/controls/OrbitControls.js',
  'https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/loaders/GLTFLoader.js',
  'https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/libs/meshopt_decoder.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== APP && k !== MOD).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// modelos .glb: guardados na primeira vez (raramente mudam); página e dados: rede primeiro, cópia guardada se estiver sem internet;
// bibliotecas e fontes de outros sites: cópia guardada primeiro
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url), same = url.origin === location.origin;
  if (same && /\.glb$/.test(url.pathname)) {
    e.respondWith(caches.open(MOD).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }))));
  } else if (same) {
    e.respondWith(fetch(req).then(r => { if (r.ok) caches.open(APP).then(c => c.put(req, r.clone())); return r; })
      .catch(() => caches.match(req, { ignoreSearch: req.mode === 'navigate' }).then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
  } else if (/cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok || r.type === 'opaque') caches.open(APP).then(c => c.put(req, r.clone())); return r; })));
  }
});
