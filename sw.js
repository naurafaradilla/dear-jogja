/* Dear Jogja service worker: app bisa dibuka offline setelah kunjungan pertama. */
const VERSION = 'dearjogja-v1';
const CORE = [
  './', './index.html', './manifest.json',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png',
  "./photos/alkid_0.jpg",  "./photos/alkid_2.jpg",  "./photos/beringharjo_1.jpg",  "./photos/beringharjo_2.jpg",  "./photos/breksi_3.jpg",  "./photos/candiijo_1.jpg",  "./photos/gudeg_0.jpg",  "./photos/gudeg_1.jpg",  "./photos/jnm_0.jpg",  "./photos/kasongan_0.jpg",  "./photos/kebunbuah_2.jpg",  "./photos/keraton_0.jpg",  "./photos/keraton_2.jpg",  "./photos/kotagede_0.jpg",  "./photos/kotagede_1.jpg",  "./photos/malioboro_0.jpg",  "./photos/mangut_0.jpg",  "./photos/merapi_0.jpg",  "./photos/paralayang_0.jpg",  "./photos/parangtritis_2.jpg",  "./photos/pinus_2.jpg",  "./photos/plaosan_0.jpg",  "./photos/prambanan_1.jpg",  "./photos/prawirotaman_1.jpg",  "./photos/ratuboko_2.jpg",  "./photos/satek_0.jpg",  "./photos/tamansari_3.jpg",  "./photos/tembi_1.jpg",  "./photos/tugu_0.jpg",  "./photos/tugu_2.jpg",  "./photos/ullen_3.jpg",
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Data dari Google Apps Script / Sheets selalu langsung ke server.
  if (/script\.google(usercontent)?\.com$/.test(url.hostname)) return;

  // Halaman: coba jaringan dulu, kalau offline pakai cache.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put('./index.html', copy));
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Foto, ikon, font: pakai cache dulu, simpan yang baru.
  const cacheable = url.origin === location.origin ||
    /(^|\.)(fonts\.googleapis\.com|fonts\.gstatic\.com|upload\.wikimedia\.org|drive\.google\.com)$/.test(url.hostname);
  if (!cacheable) return;
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(req, copy));
      }
      return res;
    }))
  );
});
