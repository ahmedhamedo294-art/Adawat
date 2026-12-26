const CACHE = 'adawat-v5';
const ASSETS = [
  './', './index.html', './bundle.js', './manifest.webmanifest',
  './vendor/pdf.min.js', './vendor/pdf.worker.min.js',
  './vendor/Amiri-Regular.ttf', './vendor/Amiri-Bold.ttf',
  './vendor/ocr/tesseract.min.js', './vendor/ocr/worker.min.js',
  './vendor/ocr/tesseract-core-simd-lstm.wasm.js', './vendor/ocr/tesseract-core-lstm.wasm.js',
  './vendor/ocr/lang/ara.traineddata.gz', './vendor/ocr/lang/eng.traineddata.gz',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
