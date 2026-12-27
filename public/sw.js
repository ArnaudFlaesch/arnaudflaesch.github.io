// Service worker of the site: works offline with the pages and files already visited.
// Pages: network first, so a new deployment is shown as soon as it is online.
// Build files (hashed names) and images: cache first.

const cacheName = "arnaudflaesch-v1";
const offlineFallback = "/";

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.add(offlineFallback)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== cacheName).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

/**
 * Fetches the request from the network and keeps a copy of a successful response.
 * @param {Cache} cache cache of the site
 * @param {Request} request page or file requested by the browser
 * @returns {Promise<Response>} the response from the network
 */
async function fetchAndCache(cache, request) {
  const response = await fetch(request);
  if (response.ok) {
    cache.put(request, response.clone());
  }
  return response;
}

/**
 * Answers with the network; offline, answers with the copy in the cache, or the home page, or a network error.
 * @param {Request} request page requested by the browser
 * @returns {Promise<Response>} the response from the network, or from the cache when offline
 */
async function networkFirst(request) {
  const cache = await caches.open(cacheName);
  try {
    return await fetchAndCache(cache, request);
  } catch {
    return (await cache.match(request)) ?? (await cache.match(offlineFallback)) ?? Response.error();
  }
}

/**
 * Answers with the copy in the cache, or fetches the file from the network the first time.
 * @param {Request} request build file or image requested by the browser
 * @returns {Promise<Response>} the response from the cache, or from the network the first time
 */
async function cacheFirst(request) {
  const cache = await caches.open(cacheName);
  return (await cache.match(request)) ?? fetchAndCache(cache, request);
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }
  const isBuildFileOrImage = url.pathname.startsWith("/_next/static/") || request.destination === "image";
  event.respondWith(isBuildFileOrImage ? cacheFirst(request) : networkFirst(request));
});
