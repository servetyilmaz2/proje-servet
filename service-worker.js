const CACHE_NAME = "pusula-shell-v1";
const APP_SHELL = [
  "index.html",
  "styles.css",
  "app.js",
  "manifest.webmanifest",
  "pusula-180.png",
  "pusula-192.png",
  "pusula-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL.map((file) => new Request(new URL(file, self.registration.scope)))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => Promise.all(
        cacheNames
          .filter((cacheName) =>
            (cacheName.startsWith("camply-shell-") || cacheName.startsWith("pusula-shell-"))
            && cacheName !== CACHE_NAME
          )
          .map((cacheName) => caches.delete(cacheName))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const requestUrl = new URL(request.url);
  if (request.method !== "GET" || requestUrl.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() => caches.match(new URL("./index.html", self.registration.scope)))
    );
    return;
  }

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok && response.type === "basic") {
          caches.open(CACHE_NAME)
            .then((cache) => cache.put(request, response.clone()))
            .catch((error) => console.error("Pusula çevrimdışı önbelleği güncellenemedi.", error));
        }
        return response;
      })
      .catch(() => caches.match(request))
  );
});
