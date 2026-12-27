// Service worker: keeps a copy of the app so it can open without internet.
// Change the version number whenever you change these files.
const CACHE = "slh-v1";
const APP = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png"];
const PDF = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
const EXTRAS = [PDF + "pdf.min.js", PDF + "pdf.worker.min.js"]; // PDF viewer

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then(async (cache) => {
    await cache.addAll(APP.map((url) => new Request(url, { cache: "reload" })));
    await Promise.allSettled(EXTRAS.map((url) => cache.add(url))); // optional files
    await self.skipWaiting();
  }));
});

// Remove old copies of this app's cache (saved student data is not touched)
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith("slh-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = request.url.split("#")[0];
  if (request.method !== "GET") return;
  if (!url.startsWith(self.registration.scope) && !EXTRAS.includes(url)) return;

  if (request.mode === "navigate") {
    // Pages: try the internet first so updates appear, then use the saved copy
    event.respondWith(fetch(request).then((response) => {
      if (!response.ok) throw new Error("Page unavailable");
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE).then((cache) => cache.put("./index.html", copy)));
      return response;
    }).catch(() => caches.match("./index.html")));
  } else {
    // Other files: use the saved copy first
    event.respondWith(caches.match(request, { ignoreSearch: true }).then((saved) => saved || fetch(request)));
  }
});
