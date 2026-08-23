const CACHE_NAME = "metalcalc-v1";

// Pages & assets to cache for offline use
const PRECACHE_URLS = [
  "/",
  "/pipe-weight-calculator",
  "/plate-weight-calculator",
  "/round-bar-weight-calculator",
  "/flat-bar-weight-calculator",
  "/angle-weight-calculator",
  "/bolt-weight-calculator",
  "/channel-weight-calculator",
  "/beam-weight-calculator",
  "/metal-density-chart",
  "/is-808-steel-table",
  "/saved",
];

// Install — cache core pages
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_URLS);
    })
  );
  self.skipWaiting();
});

// Activate — clean old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n))
      )
    )
  );
  self.clients.claim();
});

// Fetch — network-first, fallback to cache
self.addEventListener("fetch", (event) => {
  // Skip non-GET requests and external URLs
  if (event.request.method !== "GET") return;
  if (!event.request.url.startsWith(self.location.origin)) return;

  // Skip API and ad requests
  const url = new URL(event.request.url);
  if (url.pathname.startsWith("/api/") || url.hostname.includes("adsterra") || url.hostname.includes("highperformanceformat")) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Cache successful responses
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, clone);
          });
        }
        return response;
      })
      .catch(() => {
        // Offline — serve from cache
        return caches.match(event.request).then((cached) => {
          if (cached) return cached;
          // If not in cache, return offline fallback for navigation
          if (event.request.mode === "navigate") {
            return caches.match("/");
          }
          return new Response("Offline", { status: 503 });
        });
      })
  );
});