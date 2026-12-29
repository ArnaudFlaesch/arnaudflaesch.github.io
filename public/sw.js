// Service worker of the site: works offline with the pages and files already visited.
// Pages: network first, so a new deployment is shown as soon as it is online.
// Build files (hashed names) and images: cache first, unless the server asks to revalidate them.

// Renamed so that the files cached by an earlier version are deleted when this one activates
const cacheName = "arnaudflaesch-v2";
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
 * Whether the server asks to check the file again before each use, like the dev server does: its file names
 * stay the same when the code changes, so a copy served from the cache would run outdated code.
 * @param {Response} response response from the network
 * @returns {boolean} true if the response must not be served from the cache without asking the network
 */
function mustRevalidate(response) {
  return /no-cache|no-store/.test(response.headers.get("Cache-Control") ?? "");
}

/**
 * Fetches the request from the network and keeps a copy of a successful response.
 * @param {Cache} cache cache of the site
 * @param {Request} request page or file requested by the browser
 * @param {boolean} keepRevalidated whether to keep a copy of a response that asks to be revalidated
 * @returns {Promise<Response>} the response from the network
 */
async function fetchAndCache(cache, request, keepRevalidated) {
  const response = await fetch(request);
  if (response.ok && (keepRevalidated || !mustRevalidate(response))) {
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
  // Only used offline, after a failed network request: an outdated copy is better than nothing
  return fetchAndCache(cache, request, true).catch(
    async () => (await cache.match(request)) ?? (await cache.match(offlineFallback)) ?? Response.error()
  );
}

/**
 * Answers with the copy in the cache, or fetches the file from the network the first time.
 * @param {Request} request build file or image requested by the browser
 * @returns {Promise<Response>} the response from the cache, or from the network the first time
 */
async function cacheFirst(request) {
  const cache = await caches.open(cacheName);
  return (await cache.match(request)) ?? fetchAndCache(cache, request, false);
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
