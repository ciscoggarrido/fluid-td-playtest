// Cross-origin isolation for the static playtest site (Plan 0, D534).
// GitHub Pages cannot send headers, so this service worker adds COOP and COEP
// to the site's own pages and to the first script of each worker. An isolated
// page may share memory between threads, which lets the goo sim use helper
// threads (web/src/sim/goo-threads.ts). The game runs the same without it, on
// one thread.
//
// Everything else goes straight to the network. It needs no header, and a
// script handed on from here would cost more than the detour: Chrome keeps no
// compiled code for one, and would compile the whole game again on every visit.
const NEED = ['document', 'iframe', 'worker'];
/** The site sometimes fails to send a file: ask twice more before that is the answer. A worker that misses its first file
 * leaves its work to the page, and a page that does is GitHub's error. (Every other file: src/load-again.page.js.) */
const WAITS = [400, 1500];
async function ask(request) {
  for (const wait of WAITS) {
    const response = await fetch(request).catch(() => undefined);
    if (response && response.status < 500 && response.status !== 429) return response;
    await new Promise(done => setTimeout(done, wait));
  }
  return fetch(request);
}
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (!NEED.includes(request.destination) || new URL(request.url).origin !== self.location.origin) return;
  // Static imports have destination 'worker' too. They use CORS and start no new client, so keep the browser's script cache.
  if (request.destination === 'worker' && request.mode === 'cors' && event.resultingClientId === '') return;
  if (request.cache === 'only-if-cached' && request.mode !== 'same-origin') return;
  event.respondWith(ask(request).then(response => {
    if (response.status === 0 || response.type === 'opaque' || response.type === 'opaqueredirect') return response;
    const headers = new Headers(response.headers);
    headers.set('Cross-Origin-Opener-Policy', 'same-origin');
    headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
    // The match that the menu loads behind itself (web/src/menu/load-ahead.ts): isolated on its own, so that Chrome runs
    // it in a process of its own, and with helper threads even where the menu's page has none yet.
    if (request.destination === 'iframe') headers.set('Document-Isolation-Policy', 'isolate-and-require-corp');
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }));
});
