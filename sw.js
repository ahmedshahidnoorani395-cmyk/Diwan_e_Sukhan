const CACHE='diwan-e-sukhan-v1';
const FILES=['./','./index.html','./manifest.webmanifest','./assets/ahmad-shahid-logo.png','./assets/profile.jpg','./audio/abhi-se.m4a','./audio/batana-mat.m4a','./audio/ik-muddat.m4a','./audio/kabhi-khushi-se.m4a','./audio/ungliyan.m4a'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
