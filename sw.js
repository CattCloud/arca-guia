/* ARCA Gym: que la guía funcione sin señal.
   - Página y rutina (index.html, semana.js, manifest): primero la red, para que el lunes aparezca la rutina nueva;
     si no hay red en 4 segundos, la última copia guardada.
   - Fuentes, imágenes e íconos: primero la copia guardada.
   - Videos: la primera vez se ven normal y se guardan completos aparte; después salen del teléfono, también por tramos (Range).
   - Lo que no es de este sitio (el envío de cierres a la hoja de Google) pasa sin que este script lo toque.
   Si se agregan o cambian fuentes o imágenes, subir VERSION y actualizar PRECARGA.
   Los videos guardados nunca se refrescan solos: si se vuelven a exportar con el mismo nombre, cambiar el nombre de VIDEOS (por ejemplo 'arca-guia-videos-2'). */
const VERSION = 'v1';
const BASE = 'arca-guia-' + VERSION;
const VIDEOS = 'arca-guia-videos';   /* no se borra al subir de versión: pesan y no cambian */
const PRECARGA = [
  './', 'index.html', 'semana.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'fonts/cinzel-latin.woff2', 'fonts/cinzel-latin-ext.woff2', 'fonts/gelasio-latin.woff2', 'fonts/gelasio-latin-ext.woff2',
  'img/web/marmol.webp', 'img/web/estrellas.webp', 'img/web/suelo.webp', 'img/web/nube-izq.webp', 'img/web/nube-der.webp',
  'img/web/isla-1-lunes.webp', 'img/web/isla-2-martes.webp', 'img/web/isla-3-miercoles.webp', 'img/web/isla-4-jueves.webp',
  'img/web/isla-5-viernes.webp', 'img/web/isla-6-sabado.webp', 'img/web/isla-7-domingo.webp',
  'img/web/caballero-espalda-2-martes.webp', 'img/web/caballero-espalda-3-miercoles.webp', 'img/web/caballero-espalda-4-jueves.webp',
  'img/web/caballero-espalda-5-viernes.webp', 'img/web/caballero-espalda-6-sabado.webp', 'img/web/caballero-espalda-7-domingo.webp'
];
const OPC = { ignoreVary: true };

self.addEventListener('install', (ev) => {
  ev.waitUntil((async () => {
    const c = await caches.open(BASE);
    await Promise.allSettled(PRECARGA.map(u => c.add(u)));   /* si un archivo falla, no se cae toda la instalación */
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('arca-guia-') && k !== BASE && k !== VIDEOS) await caches.delete(k);
    await self.clients.claim();
  })());
});

async function redPrimero(req) {
  const c = await caches.open(BASE);
  const clave = req.mode === 'navigate' ? self.registration.scope : req.url;   /* ?dev, ?v= y #hash comparten la misma copia */
  try {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 4000);
    /* cache: 'no-cache' = preguntar a la red si hay algo nuevo en cada apertura (GitHub Pages guarda 10 minutos); si no cambió, la respuesta es mínima */
    const r = await fetch(req, { signal: ctl.signal, cache: 'no-cache' }); clearTimeout(t);
    if (r.ok) c.put(clave, r.clone());
    return r;
  } catch {
    return (await c.match(clave, OPC)) || new Response('Sin señal y sin copia guardada todavía.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
}

async function copiaPrimero(req) {
  const c = await caches.open(BASE);
  const hit = await c.match(req, OPC);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok) c.put(req, r.clone());
  return r;
}

const bajando = new Set();
async function guardarVideo(url) {
  if (bajando.has(url)) return;
  bajando.add(url);
  try { const r = await fetch(url); if (r.status === 200) await (await caches.open(VIDEOS)).put(url, r); } catch { /* sin red: se intenta otra vez la próxima */ }
  bajando.delete(url);
}

async function video(req, ev) {
  const url = req.url.split('#')[0];   /* el navegador conserva el #t=0.001 del video: la clave va sin fragmento */
  const c = await caches.open(VIDEOS);
  const hit = await c.match(url, OPC);
  if (!hit) { ev.waitUntil(guardarVideo(url)); return fetch(req); }   /* primera vez: se ve ya y se guarda aparte (waitUntil: el navegador no apaga el script a medias) */
  const rango = req.headers.get('range');
  if (!rango) return hit;
  const m = /bytes=(\d*)-(\d*)/.exec(rango);
  const buf = await hit.clone().arrayBuffer(), total = buf.byteLength;
  if (!m) return hit;
  const ini = m[1] === '' ? Math.max(0, total - Number(m[2])) : Number(m[1]);
  const fin = m[1] === '' || m[2] === '' ? total - 1 : Math.min(Number(m[2]), total - 1);
  if (ini >= total) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
  const trozo = buf.slice(ini, fin + 1);
  return new Response(trozo, { status: 206, statusText: 'Partial Content', headers: {
    'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Content-Length': String(trozo.byteLength), 'Content-Range': `bytes ${ini}-${fin}/${total}` } });
}

self.addEventListener('fetch', (ev) => {
  const req = ev.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  if (/\.mp4$/i.test(url.pathname)) ev.respondWith(video(req, ev));
  else if (req.mode === 'navigate' || /\/(semana\.js|manifest\.webmanifest|index\.html)$/.test(url.pathname)) ev.respondWith(redPrimero(req));
  else ev.respondWith(copiaPrimero(req));
});
