/* Service worker: funciona sin conexión. Sube CACHE al publicar cambios. */
const CACHE = "miolingo-v11";
const FILES = ["./", "index.html", "app.js", "data-en.js", "data-en-exams.js", "data-fr.js", "data-de.js", "data-it.js", "data-pt.js", "data-ru.js", "data-pl.js", "data-ro.js", "data-nl.js", "data-el.js", "data-zh.js", "data-ar.js", "data-hi.js", "data-ur.js", "data-bn.js", "data-ja.js", "data-words.js", "data-script.js", "data-academy.js", "data-topics.js", "data-topics2.js", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
