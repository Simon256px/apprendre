// Garde l'appli dans le téléphone pour qu'elle s'ouvre sans internet.
const CACHE = 'apprendre-3a66a35744';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable.png'] + ["voix/r01.mp3", "voix/r02.mp3", "voix/r03.mp3", "voix/r04.mp3", "voix/r05.mp3", "voix/r06.mp3", "voix/r07.mp3", "voix/r08.mp3", "voix/r09.mp3", "voix/r10.mp3", "voix/r100.mp3", "voix/r101.mp3", "voix/r11.mp3", "voix/r12.mp3", "voix/r13.mp3", "voix/r14.mp3", "voix/r15.mp3", "voix/r16.mp3", "voix/r17.mp3", "voix/r18.mp3", "voix/r19.mp3", "voix/r20.mp3", "voix/r21.mp3", "voix/r22.mp3", "voix/r23.mp3", "voix/r24.mp3", "voix/r25.mp3", "voix/r26.mp3", "voix/r27.mp3", "voix/r28.mp3", "voix/r29.mp3", "voix/r30.mp3", "voix/r31.mp3", "voix/r32.mp3", "voix/r33.mp3", "voix/r34.mp3", "voix/r35.mp3", "voix/r36.mp3", "voix/r37.mp3", "voix/r38.mp3", "voix/r39.mp3", "voix/r40.mp3", "voix/r41.mp3", "voix/r42.mp3", "voix/r43.mp3", "voix/r44.mp3", "voix/r45.mp3", "voix/r46.mp3", "voix/r47.mp3", "voix/r48.mp3", "voix/r49.mp3", "voix/r50.mp3", "voix/r51.mp3", "voix/r52.mp3", "voix/r53.mp3", "voix/r54.mp3", "voix/r55.mp3", "voix/r56.mp3", "voix/r57.mp3", "voix/r58.mp3", "voix/r59.mp3", "voix/r60.mp3", "voix/r61.mp3", "voix/r62.mp3", "voix/r63.mp3", "voix/r64.mp3", "voix/r65.mp3", "voix/r66.mp3", "voix/r67.mp3", "voix/r68.mp3", "voix/r69.mp3", "voix/r70.mp3", "voix/r71.mp3", "voix/r72.mp3", "voix/r73.mp3", "voix/r74.mp3", "voix/r75.mp3", "voix/r76.mp3", "voix/r77.mp3", "voix/r78.mp3", "voix/r79.mp3", "voix/r80.mp3", "voix/r81.mp3", "voix/r82.mp3", "voix/r83.mp3", "voix/r84.mp3", "voix/r85.mp3", "voix/r86.mp3", "voix/r87.mp3", "voix/r88.mp3", "voix/r89.mp3", "voix/r90.mp3", "voix/r91.mp3", "voix/r92.mp3", "voix/r93.mp3", "voix/r94.mp3", "voix/r95.mp3", "voix/r96.mp3", "voix/r97.mp3", "voix/r98.mp3", "voix/r99.mp3"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // la page : réseau d'abord (pour recevoir les mises à jour), sinon la copie gardée
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req.url, {cache: 'no-cache', credentials: 'same-origin'}).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('index.html', c)); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  // le reste (icônes, police) : copie gardée d'abord, mise à jour en arrière-plan
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    })));
  }
});
