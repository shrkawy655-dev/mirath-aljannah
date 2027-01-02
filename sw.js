/* ميراث الجنة - Service Worker مع تحديث تلقائي آمن */
const CACHE = "mirath-aljannah-v8.1.0";
const CORE = [
  "./",
  "./index.html",
  "./styles.css",
  "./config.js",
  "./app.js",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./data/azkar.json",
  "./data/extras.json",
  "./data/nawawi.json",
  "./data/surahs.json",
  "./data/quran-pages.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ("focus" in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow("./");
    })
  );
});

function networkFirst(req, fallbackKey) {
  return fetch(req, { cache: "no-store" })
    .then((res) => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(fallbackKey || req, copy)).catch(() => {});
      }
      return res;
    })
    .catch(() => caches.match(fallbackKey || req).then((hit) => hit || caches.match("./index.html")));
}

function cacheFirst(req) {
  return caches.match(req).then((hit) => {
    if (hit) return hit;
    return fetch(req).then((res) => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      }
      return res;
    });
  });
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const path = url.pathname;
  // Always check network first for version.json, config, HTML, JS, CSS so updates roll out automatically
  if (
    req.mode === "navigate" ||
    path.endsWith("/") ||
    path.endsWith(".html") ||
    path.endsWith("version.json") ||
    path.endsWith("config.js") ||
    path.endsWith("app.js") ||
    path.endsWith("styles.css") ||
    path.endsWith("manifest.webmanifest")
  ) {
    event.respondWith(networkFirst(req, req.mode === "navigate" ? "./index.html" : undefined));
    return;
  }

  // Static data files & icons: cache-first for fast offline load
  event.respondWith(cacheFirst(req));
});
