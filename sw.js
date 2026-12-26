/* Mis viajes: guarda todas las guías en el dispositivo para usarlas sin conexión. */
const VERSION = 'viajes-f037be18d4';
const ASSETS = ["bangkok/index.html","chiangmai/img/p1.jpg","chiangmai/img/p10.jpg","chiangmai/img/p11.jpg","chiangmai/img/p12.jpg","chiangmai/img/p13.jpg","chiangmai/img/p14.jpg","chiangmai/img/p15.jpg","chiangmai/img/p16.jpg","chiangmai/img/p17.jpg","chiangmai/img/p18.jpg","chiangmai/img/p19.jpg","chiangmai/img/p2.jpg","chiangmai/img/p20.jpg","chiangmai/img/p21.jpg","chiangmai/img/p22.jpg","chiangmai/img/p23.jpg","chiangmai/img/p24.jpg","chiangmai/img/p25.jpg","chiangmai/img/p26.jpg","chiangmai/img/p27.jpg","chiangmai/img/p28.jpg","chiangmai/img/p29.jpg","chiangmai/img/p3.jpg","chiangmai/img/p30.jpg","chiangmai/img/p31.jpg","chiangmai/img/p32.jpg","chiangmai/img/p33.jpg","chiangmai/img/p34.jpg","chiangmai/img/p35.jpg","chiangmai/img/p36.jpg","chiangmai/img/p37.jpg","chiangmai/img/p38.jpg","chiangmai/img/p39.jpg","chiangmai/img/p4.jpg","chiangmai/img/p40.jpg","chiangmai/img/p41.jpg","chiangmai/img/p42.jpg","chiangmai/img/p43.jpg","chiangmai/img/p44.jpg","chiangmai/img/p45.jpg","chiangmai/img/p46.jpg","chiangmai/img/p47.jpg","chiangmai/img/p48.jpg","chiangmai/img/p49.jpg","chiangmai/img/p5.jpg","chiangmai/img/p50.jpg","chiangmai/img/p51.jpg","chiangmai/img/p52.jpg","chiangmai/img/p6.jpg","chiangmai/img/p7.jpg","chiangmai/img/p8.jpg","chiangmai/img/p9.jpg","chiangmai/index.html","chongqing/img/p1.jpg","chongqing/img/p11.jpg","chongqing/img/p12.jpg","chongqing/img/p13.jpg","chongqing/img/p14.jpg","chongqing/img/p16.jpg","chongqing/img/p2.jpg","chongqing/img/p20.jpg","chongqing/img/p24.jpg","chongqing/img/p25.jpg","chongqing/img/p27.jpg","chongqing/img/p28.jpg","chongqing/img/p29.jpg","chongqing/img/p3.jpg","chongqing/img/p30.jpg","chongqing/img/p32.jpg","chongqing/img/p34.jpg","chongqing/img/p35.jpg","chongqing/img/p36.jpg","chongqing/img/p37.jpg","chongqing/img/p38.jpg","chongqing/img/p4.jpg","chongqing/img/p42.jpg","chongqing/img/p44.jpg","chongqing/img/p45.jpg","chongqing/img/p48.jpg","chongqing/img/p5.jpg","chongqing/img/p50.jpg","chongqing/img/p6.jpg","chongqing/img/p60.jpg","chongqing/img/p62.jpg","chongqing/img/p63.jpg","chongqing/img/p65.jpg","chongqing/img/p67.jpg","chongqing/img/p68.jpg","chongqing/img/p69.jpg","chongqing/img/p70.jpg","chongqing/img/p71.jpg","chongqing/img/p72.jpg","chongqing/img/p73.jpg","chongqing/img/p8.jpg","chongqing/img/p80.jpg","chongqing/img/p81.jpg","chongqing/img/p82.jpg","chongqing/img/p9.jpg","chongqing/index.html","fonts/fonts.css","fonts/sofia-sans-condensed-latin-600-normal.woff2","fonts/sofia-sans-condensed-latin-700-normal.woff2","fonts/sofia-sans-condensed-latin-800-normal.woff2","fonts/sofia-sans-condensed-latin-ext-600-normal.woff2","fonts/sofia-sans-condensed-latin-ext-700-normal.woff2","fonts/sofia-sans-condensed-latin-ext-800-normal.woff2","fonts/sofia-sans-latin-400-normal.woff2","fonts/sofia-sans-latin-500-normal.woff2","fonts/sofia-sans-latin-600-italic.woff2","fonts/sofia-sans-latin-700-normal.woff2","fonts/sofia-sans-latin-ext-400-normal.woff2","fonts/sofia-sans-latin-ext-500-normal.woff2","fonts/sofia-sans-latin-ext-600-italic.woff2","fonts/sofia-sans-latin-ext-700-normal.woff2","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","index.html","manifest.webmanifest"];
const BYTES = 8442902;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(ASSETS.map(u => new Request(u, {cache: 'reload'}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('viajes-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(respond(req, url));
});

async function respond(req, url) {
  const cache = await caches.open(VERSION);
  const key = url.pathname.endsWith('/') ? url.origin + url.pathname + 'index.html' : url.origin + url.pathname;
  const hit = await cache.match(key, {ignoreSearch: true});
  if (hit) return hit;
  try {
    return await fetch(req);
  } catch (err) {
    if (req.mode === 'navigate') {
      const home = await cache.match(new URL('index.html', self.registration.scope).href);
      if (home) return home;
    }
    throw err;
  }
}

self.addEventListener('message', e => {
  if (e.data !== 'status') return;
  e.waitUntil((async () => {
    let n = 0;
    if (await caches.has(VERSION)) n = (await (await caches.open(VERSION)).keys()).length;
    if (e.source) e.source.postMessage({type: 'status', version: VERSION, total: ASSETS.length, cached: n,
      mb: (BYTES / 1048576).toFixed(1)});
  })());
});
