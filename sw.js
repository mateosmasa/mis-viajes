/* Mis viajes: guarda todas las guías en el dispositivo para usarlas sin conexión. */
const VERSION = 'viajes-e83d1bae8b';
const ASSETS = ["bangkok/index.html","chiangmai/img/p1.jpg","chiangmai/img/p10.jpg","chiangmai/img/p11.jpg","chiangmai/img/p12.jpg","chiangmai/img/p13.jpg","chiangmai/img/p14.jpg","chiangmai/img/p15.jpg","chiangmai/img/p16.jpg","chiangmai/img/p17.jpg","chiangmai/img/p18.jpg","chiangmai/img/p19.jpg","chiangmai/img/p2.jpg","chiangmai/img/p20.jpg","chiangmai/img/p21.jpg","chiangmai/img/p22.jpg","chiangmai/img/p23.jpg","chiangmai/img/p24.jpg","chiangmai/img/p25.jpg","chiangmai/img/p26.jpg","chiangmai/img/p27.jpg","chiangmai/img/p28.jpg","chiangmai/img/p29.jpg","chiangmai/img/p3.jpg","chiangmai/img/p30.jpg","chiangmai/img/p31.jpg","chiangmai/img/p32.jpg","chiangmai/img/p33.jpg","chiangmai/img/p34.jpg","chiangmai/img/p35.jpg","chiangmai/img/p36.jpg","chiangmai/img/p37.jpg","chiangmai/img/p38.jpg","chiangmai/img/p39.jpg","chiangmai/img/p4.jpg","chiangmai/img/p40.jpg","chiangmai/img/p41.jpg","chiangmai/img/p42.jpg","chiangmai/img/p43.jpg","chiangmai/img/p44.jpg","chiangmai/img/p45.jpg","chiangmai/img/p46.jpg","chiangmai/img/p47.jpg","chiangmai/img/p48.jpg","chiangmai/img/p49.jpg","chiangmai/img/p5.jpg","chiangmai/img/p50.jpg","chiangmai/img/p51.jpg","chiangmai/img/p52.jpg","chiangmai/img/p6.jpg","chiangmai/img/p7.jpg","chiangmai/img/p8.jpg","chiangmai/img/p9.jpg","chiangmai/index.html","chongqing/img/p1.jpg","chongqing/img/p11.jpg","chongqing/img/p12.jpg","chongqing/img/p13.jpg","chongqing/img/p14.jpg","chongqing/img/p16.jpg","chongqing/img/p2.jpg","chongqing/img/p20.jpg","chongqing/img/p24.jpg","chongqing/img/p25.jpg","chongqing/img/p27.jpg","chongqing/img/p28.jpg","chongqing/img/p29.jpg","chongqing/img/p3.jpg","chongqing/img/p30.jpg","chongqing/img/p32.jpg","chongqing/img/p34.jpg","chongqing/img/p35.jpg","chongqing/img/p36.jpg","chongqing/img/p37.jpg","chongqing/img/p38.jpg","chongqing/img/p4.jpg","chongqing/img/p42.jpg","chongqing/img/p44.jpg","chongqing/img/p45.jpg","chongqing/img/p48.jpg","chongqing/img/p5.jpg","chongqing/img/p50.jpg","chongqing/img/p6.jpg","chongqing/img/p60.jpg","chongqing/img/p62.jpg","chongqing/img/p63.jpg","chongqing/img/p65.jpg","chongqing/img/p67.jpg","chongqing/img/p68.jpg","chongqing/img/p69.jpg","chongqing/img/p70.jpg","chongqing/img/p71.jpg","chongqing/img/p72.jpg","chongqing/img/p73.jpg","chongqing/img/p8.jpg","chongqing/img/p80.jpg","chongqing/img/p81.jpg","chongqing/img/p82.jpg","chongqing/img/p9.jpg","chongqing/index.html","fonts/fonts.css","fonts/sofia-sans-condensed-latin-600-normal.woff2","fonts/sofia-sans-condensed-latin-700-normal.woff2","fonts/sofia-sans-condensed-latin-800-normal.woff2","fonts/sofia-sans-condensed-latin-ext-600-normal.woff2","fonts/sofia-sans-condensed-latin-ext-700-normal.woff2","fonts/sofia-sans-condensed-latin-ext-800-normal.woff2","fonts/sofia-sans-latin-400-normal.woff2","fonts/sofia-sans-latin-500-normal.woff2","fonts/sofia-sans-latin-600-italic.woff2","fonts/sofia-sans-latin-700-normal.woff2","fonts/sofia-sans-latin-ext-400-normal.woff2","fonts/sofia-sans-latin-ext-500-normal.woff2","fonts/sofia-sans-latin-ext-600-italic.woff2","fonts/sofia-sans-latin-ext-700-normal.woff2","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","index.html","manifest.webmanifest"];
const BYTES = 8457239;
// Photos the guides show straight from Wikimedia Commons: saved on first use and kept across versions.
const PHOTOS = ["https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Thai_green_%28unripe%29_mango.jpg/960px-Thai_green_%28unripe%29_mango.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Workers_cutting_meat_or_fish_in_Khlong_Toei_market%2C_Bangkok.jpg/960px-Workers_cutting_meat_or_fish_in_Khlong_Toei_market%2C_Bangkok.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Wat_Saket%2C_Golden_Mount%2C_Bangkok%2C_Thailand.jpg/960px-Wat_Saket%2C_Golden_Mount%2C_Bangkok%2C_Thailand.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Banthat_Thong_Road.jpg/960px-Banthat_Thong_Road.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Maeklong_Railway_Market_%287996368372%29.jpg/960px-Maeklong_Railway_Market_%287996368372%29.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Chatuchak_Weekend_Market.jpg/960px-Chatuchak_Weekend_Market.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Sooksiam_Indoor_Floating_Market.jpg/960px-Sooksiam_Indoor_Floating_Market.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Damnoen_Saduak_-_March%C3%A9_flottant.jpg/960px-Damnoen_Saduak_-_March%C3%A9_flottant.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Wang_Lang_Pier_Bangkok.jpg/960px-Wang_Lang_Pier_Bangkok.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Thanon_Yaowarat%2C_Bangkok%2C_Thailand_%284245968169%29.jpg/960px-Thanon_Yaowarat%2C_Bangkok%2C_Thailand_%284245968169%29.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/SookSiam%40ICONSIAM_Thailand.jpg/960px-SookSiam%40ICONSIAM_Thailand.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Wat_Pho%2C_Bangkok%2C_Tailandia%2C_2013-08-22%2C_DD_06.jpg/960px-Wat_Pho%2C_Bangkok%2C_Tailandia%2C_2013-08-22%2C_DD_06.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Yaowarat_at_night_%2832455695783%29.jpg/960px-Yaowarat_at_night_%2832455695783%29.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Chatuchak_Weekend_Market_Soi.jpg/960px-Chatuchak_Weekend_Market_Soi.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Floating_market_at_Damnoen_Saduak_2.JPG/960px-Floating_market_at_Damnoen_Saduak_2.JPG","https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Templo_Wat_Arun%2C_Bangkok%2C_Tailandia%2C_2013-08-22%2C_DD_16.jpg/960px-Templo_Wat_Arun%2C_Bangkok%2C_Tailandia%2C_2013-08-22%2C_DD_16.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Phat_thai_-_Bangkok_-_2017-06-16_%28001%29.jpg/960px-Phat_thai_-_Bangkok_-_2017-06-16_%28001%29.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Reclining_Buddha_feet.jpg/960px-Reclining_Buddha_feet.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Talat_Noi%2C_Samphanthawong%2C_Bangkok%2C_Thailand_-_panoramio.jpg/960px-Talat_Noi%2C_Samphanthawong%2C_Bangkok%2C_Thailand_-_panoramio.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Templo_Wat_Arun%2C_Bangkok%2C_Tailandia%2C_2013-08-22%2C_DD_30.jpg/960px-Templo_Wat_Arun%2C_Bangkok%2C_Tailandia%2C_2013-08-22%2C_DD_30.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Maeklong_Railway_Market_%2820241012a%29_%2854222834865%29.jpg/960px-Maeklong_Railway_Market_%2820241012a%29_%2854222834865%29.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Pak_Khlong_Talat_in_Phra_Nakhon_District%2C_Bangkok%2C_Thailand.jpg/960px-Pak_Khlong_Talat_in_Phra_Nakhon_District%2C_Bangkok%2C_Thailand.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Klong_Toey_Market_Bangkok.jpg/960px-Klong_Toey_Market_Bangkok.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Flowermarket.jpg/960px-Flowermarket.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Talat_Noi_Street_Art.jpg/960px-Talat_Noi_Street_Art.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Victory_Monument%2C_Bangkok%2C_Thailand_%287053104049%29.jpg/960px-Victory_Monument%2C_Bangkok%2C_Thailand_%287053104049%29.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Atmosphere_of_Tha_Tian_Market_.jpg/960px-Atmosphere_of_Tha_Tian_Market_.jpg"];
const PHOTO_CACHE = 'fotos-v1';
let photoRun = null;

function fetchPhoto(url, mode) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 20000);
  return fetch(url, {mode, credentials: 'omit', signal: ctl.signal}).finally(() => clearTimeout(t));
}

async function getPhoto(url) {
  try {
    return await fetchPhoto(url, 'cors');
  } catch (err) {
    if (err && err.name === 'AbortError') throw err;
    return fetchPhoto(url, 'no-cors');  // still shows in an <img> and can be kept
  }
}

function cachePhotos() {
  if (!PHOTOS.length) return Promise.resolve();
  if (photoRun) return photoRun;
  photoRun = (async () => {
    const c = await caches.open(PHOTO_CACHE);
    const have = new Set((await c.keys()).map(r => r.url));
    const todo = PHOTOS.filter(u => !have.has(u));
    let i = 0;
    const worker = async () => {
      while (i < todo.length) {
        const u = todo[i++];
        try {
          const r = await getPhoto(u);
          if (r.ok || r.type === 'opaque') await c.put(u, r);
        } catch (err) { /* offline or slow: tried again next time the app opens */ }
      }
    };
    await Promise.all([worker(), worker(), worker()]);
  })().finally(() => { photoRun = null; });
  return photoRun;
}

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(ASSETS.map(u => new Request(u, {cache: 'reload'}))))
    .then(() => Promise.race([cachePhotos(), new Promise(r => setTimeout(r, 60000))]))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('viajes-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => caches.open(PHOTO_CACHE))
    .then(c => c.keys().then(ks => Promise.all(ks.filter(r => !PHOTOS.includes(r.url)).map(r => c.delete(r)))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'upload.wikimedia.org') { e.respondWith(photo(req)); return; }
  if (url.origin !== self.location.origin) return;
  e.respondWith(respond(req, url));
});

async function photo(req) {
  const c = await caches.open(PHOTO_CACHE);
  const hit = await c.match(req.url);
  if (hit) return hit;
  const r = await getPhoto(req.url);
  if ((r.ok || r.type === 'opaque') && PHOTOS.includes(req.url)) c.put(req.url, r.clone()).catch(() => {});
  return r;
}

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
    let n = 0, p = 0;
    if (await caches.has(VERSION)) n = (await (await caches.open(VERSION)).keys()).length;
    if (PHOTOS.length) {
      const have = new Set((await (await caches.open(PHOTO_CACHE)).keys()).map(r => r.url));
      p = PHOTOS.filter(u => have.has(u)).length;
    }
    if (e.source) e.source.postMessage({type: 'status', version: VERSION, total: ASSETS.length, cached: n,
      mb: (BYTES / 1048576).toFixed(1), photos: p, ptotal: PHOTOS.length});
    if (p < PHOTOS.length) await cachePhotos();
  })());
});
