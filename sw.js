/* Mis viajes: guarda todas las guías en el dispositivo para usarlas sin conexión. */
const VERSION = 'viajes-0017d54e36';
const BUILT = '27 dic, 01:28';
// every file of the app with the start of its SHA-256: unchanged files are copied from the previous version
const ASSETS = {"bangkok/index.html": "af3d70b4564efab2","chiangmai/img/p1.jpg": "3962723721230811","chiangmai/img/p10.jpg": "b7b9fdb97023cbd4","chiangmai/img/p11.jpg": "0e87de26c5bc26ce","chiangmai/img/p12.jpg": "595b96e48001e05c","chiangmai/img/p13.jpg": "b1c780a88d5a89c2","chiangmai/img/p14.jpg": "724d06cc81fb593d","chiangmai/img/p15.jpg": "d04b276b12ff6197","chiangmai/img/p16.jpg": "f164f4fe1cb6d868","chiangmai/img/p17.jpg": "db08c175fb23aa23","chiangmai/img/p18.jpg": "b781173b85d7fb30","chiangmai/img/p19.jpg": "a9ca8e702187e5f4","chiangmai/img/p2.jpg": "967eac63ecf9e3bd","chiangmai/img/p20.jpg": "6c18501462b31bc6","chiangmai/img/p21.jpg": "1ef0d9a20788c380","chiangmai/img/p22.jpg": "d00c7a17294f8ddc","chiangmai/img/p23.jpg": "e1104c8620f813dc","chiangmai/img/p24.jpg": "07bc407cf42d22b4","chiangmai/img/p25.jpg": "a1f16b48da34cbf9","chiangmai/img/p26.jpg": "79ca9759c5674ddd","chiangmai/img/p27.jpg": "1aa986fe073623c5","chiangmai/img/p28.jpg": "f23a03002fcd4e3c","chiangmai/img/p29.jpg": "a114a7514fc93603","chiangmai/img/p3.jpg": "f719ae426b99f8d1","chiangmai/img/p30.jpg": "b34276bc8b823ab5","chiangmai/img/p31.jpg": "cc4ebc986d53d838","chiangmai/img/p32.jpg": "45330bc6e60a5426","chiangmai/img/p33.jpg": "313747d875f45a04","chiangmai/img/p34.jpg": "dbe1a77d25f58dee","chiangmai/img/p35.jpg": "9805366fa66a6a72","chiangmai/img/p36.jpg": "70f9f5708c556fd8","chiangmai/img/p37.jpg": "c61758a82cd1ba89","chiangmai/img/p38.jpg": "96c0dcc5b691e987","chiangmai/img/p39.jpg": "7aeacdba30dc7a2e","chiangmai/img/p4.jpg": "8c90b61946e7ca0a","chiangmai/img/p40.jpg": "f702fee9a921dd88","chiangmai/img/p41.jpg": "0c09f99621278bcd","chiangmai/img/p42.jpg": "f67124011ff9da77","chiangmai/img/p43.jpg": "57a2a83ab74f433a","chiangmai/img/p44.jpg": "3b923a28d77513ab","chiangmai/img/p45.jpg": "d8b11d0b4a131b18","chiangmai/img/p46.jpg": "7c3caab7f456574b","chiangmai/img/p47.jpg": "7538802c93961584","chiangmai/img/p48.jpg": "111cfaab735a577f","chiangmai/img/p49.jpg": "f15932da2a915332","chiangmai/img/p5.jpg": "34ea53d13ea42780","chiangmai/img/p50.jpg": "f3c690eecd215378","chiangmai/img/p51.jpg": "166b308d2fd5edde","chiangmai/img/p52.jpg": "816e56efb7630a88","chiangmai/img/p6.jpg": "0ab12cb4a6c5cc79","chiangmai/img/p7.jpg": "3e5482bbe436be35","chiangmai/img/p8.jpg": "0bf6198cd89b78b8","chiangmai/img/p9.jpg": "3bd47200a9d66291","chiangmai/index.html": "0ea245af62f9ad96","chongqing/img/p1.jpg": "4457ef001f80ae04","chongqing/img/p11.jpg": "476b30b2b4aadf72","chongqing/img/p12.jpg": "cf55afd98bc45d6d","chongqing/img/p13.jpg": "d2319876bdc90fd1","chongqing/img/p14.jpg": "b2a28b32d1508170","chongqing/img/p16.jpg": "ef3b915c0d44b6ca","chongqing/img/p2.jpg": "09a646131d93dee0","chongqing/img/p20.jpg": "3b64b7be5b667aee","chongqing/img/p24.jpg": "eb00679f49c168b5","chongqing/img/p25.jpg": "04899e33a5663b6a","chongqing/img/p27.jpg": "4e3e084f6f5c8eb3","chongqing/img/p28.jpg": "6805b6207d25c7fb","chongqing/img/p29.jpg": "6900781a2a6d948a","chongqing/img/p3.jpg": "dd049f9a6525ca9b","chongqing/img/p30.jpg": "2dc7dd2832c9e78c","chongqing/img/p32.jpg": "57b76e825e51a2bc","chongqing/img/p34.jpg": "ba09c9356e1b5d0c","chongqing/img/p35.jpg": "a4a6713f8486299c","chongqing/img/p36.jpg": "6ea02b5ee4399d91","chongqing/img/p37.jpg": "54a3f490cc231bd5","chongqing/img/p38.jpg": "04603f5a53c0d034","chongqing/img/p4.jpg": "217ad51faf231c50","chongqing/img/p42.jpg": "71c4eaef3375bd97","chongqing/img/p44.jpg": "7b0fb8fa6767f3f4","chongqing/img/p45.jpg": "79bc961311ef0b72","chongqing/img/p48.jpg": "8f55135050d058cc","chongqing/img/p5.jpg": "4863f7577baab47c","chongqing/img/p50.jpg": "c79d4e957eb409e7","chongqing/img/p6.jpg": "faa6349f583e3880","chongqing/img/p60.jpg": "e47f36a226fcef22","chongqing/img/p62.jpg": "ab53619d5bbcdfeb","chongqing/img/p63.jpg": "e6ad0b0be720abd8","chongqing/img/p65.jpg": "c9640c6892e0ed92","chongqing/img/p67.jpg": "9087934f93bcb3c5","chongqing/img/p68.jpg": "4adfed576b2214a5","chongqing/img/p69.jpg": "0923876cb667a17c","chongqing/img/p70.jpg": "fb91b4ca0c25f8fc","chongqing/img/p71.jpg": "9184cb92c4c9fac6","chongqing/img/p72.jpg": "5c350260efbe483f","chongqing/img/p73.jpg": "0284958c28f7d129","chongqing/img/p8.jpg": "d826f4c3a2d3f4eb","chongqing/img/p80.jpg": "223a9716bab93b0a","chongqing/img/p81.jpg": "4fba3995a7523108","chongqing/img/p82.jpg": "853a93cb53dc0077","chongqing/img/p9.jpg": "14938482314fa572","chongqing/index.html": "390982b92a372da2","fonts/fonts.css": "3592a6b96c50e74b","fonts/sofia-sans-condensed-latin-600-normal.woff2": "9733273737090243","fonts/sofia-sans-condensed-latin-700-normal.woff2": "5a238166e41ba16b","fonts/sofia-sans-condensed-latin-800-normal.woff2": "a88f414701e45c7a","fonts/sofia-sans-condensed-latin-ext-600-normal.woff2": "c19eca36bfa4bf0c","fonts/sofia-sans-condensed-latin-ext-700-normal.woff2": "8871a38133b94512","fonts/sofia-sans-condensed-latin-ext-800-normal.woff2": "a39aace8a2e9df44","fonts/sofia-sans-latin-400-normal.woff2": "530c2b2550749d67","fonts/sofia-sans-latin-500-normal.woff2": "9d1c6e3408894fea","fonts/sofia-sans-latin-600-italic.woff2": "1119fbe26d1a175f","fonts/sofia-sans-latin-700-normal.woff2": "c89cc7fc82944474","fonts/sofia-sans-latin-ext-400-normal.woff2": "bb5d8634f36eb59b","fonts/sofia-sans-latin-ext-500-normal.woff2": "f7b8bb022b92f675","fonts/sofia-sans-latin-ext-600-italic.woff2": "c0ccd60bac4dfb0b","fonts/sofia-sans-latin-ext-700-normal.woff2": "e0f89acf334a6dd6","icons/apple-touch-icon.png": "c036049f238ca88d","icons/favicon-32.png": "3b6e096a10b631ec","icons/icon-192.png": "366606e722308609","icons/icon-512.png": "93cfe37e52b33487","icons/icon-maskable-512.png": "4cda148e1cbbd81b","index.html": "627f5417281b5afb","manifest.webmanifest": "82051b514d472cc0"};
const BYTES = 8457687;
const PATHS = Object.keys(ASSETS);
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

async function digest(buf) {
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', buf));
  return Array.from(h.slice(0, 8), b => b.toString(16).padStart(2, '0')).join('');
}

async function tell(msg) {
  for (const c of await self.clients.matchAll({type: 'window', includeUncontrolled: true})) c.postMessage(msg);
}

// Only files that changed are downloaded (with ?v=<hash>, so no stale copy from the CDN); the rest are
// copied from the version already on the phone after checking their hash. The pages hear the progress.
async function installFiles() {
  const cache = await caches.open(VERSION);
  const olds = [];
  for (const k of await caches.keys()) if (k.startsWith('viajes-') && k !== VERSION) olds.push(await caches.open(k));
  let i = 0, done = 0, fetched = 0;
  const update = olds.length > 0;
  const worker = async () => {
    while (i < PATHS.length) {
      const path = PATHS[i++], want = ASSETS[path];
      const url = new URL(path, self.registration.scope).href;
      if (!(await cache.match(url))) {
        let res = null;
        for (const old of olds) {
          const hit = await old.match(url);
          if (!hit) continue;
          const buf = await hit.arrayBuffer();
          if (await digest(buf) === want) res = new Response(buf, {headers: hit.headers});
          break;
        }
        if (!res) {
          const r = await fetch(new Request(url + '?v=' + want, {cache: 'reload'}));
          if (!r.ok) throw new Error('no se pudo descargar ' + path);
          const buf = await r.arrayBuffer();
          if (await digest(buf) !== want) throw new Error('versión a medias de ' + path);
          res = new Response(buf, {headers: r.headers});
          fetched++;
        }
        await cache.put(url, res);
      }
      done++;
      if (done % 4 === 0 || done === PATHS.length) tell({type: 'progress', done, total: PATHS.length, update, fetched});
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
}

self.addEventListener('install', e => {
  e.waitUntil(installFiles().then(() => self.skipWaiting()));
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
    if (e.source) e.source.postMessage({type: 'status', version: VERSION, built: BUILT, total: PATHS.length, cached: n,
      mb: (BYTES / 1048576).toFixed(1), photos: p, ptotal: PHOTOS.length});
    if (p < PHOTOS.length) await cachePhotos();
  })());
});
