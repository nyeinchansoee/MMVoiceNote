const CACHE_NAME = "mmvoicenote-pwa-v1";
const APP_SHELL_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json"
];

// Install Event: Cache core App Shell files
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL_ASSETS))
  );
  self.skipWaiting();
});

// Activate Event: Remove old caches when updating version
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Fetch Event: Network-First for API calls, Cache-First/Fallback for App Shell
self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // Never cache AI API POST requests
  if (req.method !== "GET" || url.hostname.includes("generativelanguage.googleapis.com")) {
    return;
  }

  event.respondWith(
    fetch(req)
      .then((networkRes) => {
        // Save a copy of valid GET responses (including fonts/CSS) for offline use
        if (networkRes && networkRes.status === 200) {
          const clone = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return networkRes;
      })
      .catch(() => {
        // Offline fallback from cache
        return caches.match(req).then((cached) => cached || caches.match("./index.html"));
      })
  );
});