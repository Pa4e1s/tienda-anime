
const VERSION = "v4";
const CACHE_NAME = `tienda-anime-${VERSION}`;
const OFFLINE_URL = "./offline.html";

const APP_SHELL = [
  "./",
  "./index.html",
  "./nosotros.html",
  "./productos.html",
  "./galeria.html",
  "./contacto.html",
  "./carrito.html",
  "./offline.html",
  "./manifest.webmanifest",
  "./css/styles.css",
  "./js/script.js",
  "./js/script1.js",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key =>
          key.startsWith("tienda-anime-") && key !== CACHE_NAME
        ).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

// Red primero: intenta obtener páginas actualizadas.
async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);

  try {
    const response = await fetch(request);

    if (response && response.ok) {
      await cache.put(request, response.clone());
    }

    return response;
  } catch (error) {
    return (await cache.match(request)) ||
           (await cache.match(OFFLINE_URL));
  }
}

// Caché primero: CSS, JavaScript e imágenes.
async function cacheFirst(request) {
  const cached = await caches.match(request);

  if (cached) return cached;

  const response = await fetch(request);

  if (response && response.ok) {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response.clone());
  }

  return response;
}

self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // No interceptar recursos externos.
  if (url.origin !== self.location.origin) return;

  if (
    request.mode === "navigate" ||
    request.destination === "document"
  ) {
    event.respondWith(networkFirst(request));
  } else {
    event.respondWith(cacheFirst(request));
  }
});
