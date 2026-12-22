// Cross-origin isolation for the static playtest site (Plan 0, D534).
// GitHub Pages cannot send headers, so this service worker adds COOP and COEP
// to the site's own pages and files. An isolated page may share memory between
// threads, which lets the goo sim use helper threads (web/src/sim/goo-threads.ts).
// Requests to other origins pass through untouched. The game runs the same
// without it, on one thread.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (new URL(request.url).origin !== self.location.origin) return;
  if (request.cache === 'only-if-cached' && request.mode !== 'same-origin') return;
  event.respondWith(fetch(request).then(response => {
    if (response.status === 0 || response.type === 'opaque' || response.type === 'opaqueredirect') return response;
    const headers = new Headers(response.headers);
    headers.set('Cross-Origin-Opener-Policy', 'same-origin');
    headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }));
});
