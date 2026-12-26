/*
 * Kalimat – service worker.
 * Change VERSION whenever any app file changes: that is what makes installed copies update.
 * Only the file cache lives here. Decks and progress are in IndexedDB and are never touched.
 */
const VERSION = '1.0.0';
const PREFIX = 'kalimat-app-cache-';
const CACHE = PREFIX + VERSION;

const FILES = [
  './',
  './styles.css',
  './app.js',
  './scheduler.js',
  './db.js',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

const ROOT = new URL('./', self.location).href;
const URLS = new Set(FILES.map((file) => new URL(file, ROOT).href));

/** Safari refuses redirected responses for page loads, so those are rebuilt before caching. */
async function precache() {
  const cache = await caches.open(CACHE);
  await Promise.all([...URLS].map(async (url) => {
    const response = await fetch(new Request(url, { cache: 'reload' }));
    if (!response.ok) throw new Error(`${response.status} ${url}`);
    const clean = response.redirected
      ? new Response(await response.blob(), { headers: response.headers })
      : response;
    await cache.put(url, clean);
  }));
}

self.addEventListener('install', (event) => {
  event.waitUntil(precache());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith(PREFIX) && n !== CACHE).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'activate-update') self.skipWaiting();
  if (event.data === 'version' && event.ports[0]) event.ports[0].postMessage(VERSION);
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  let key = url.origin + url.pathname;
  if (key === ROOT + 'index.html') key = ROOT;
  // Anything that is not one of this app's own files goes to the network untouched.
  if (!URLS.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(key)) || fetch(request);
  })());
});
