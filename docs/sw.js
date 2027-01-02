// Çevrimdışı çalışma. Dosyalar değişince SURUM'u artırın.
const SURUM = 'v26';
const KABUK = 'kabuk-' + SURUM;
// Bu adı değiştirmeyin: değişirse kullanıcıların indirdiği ilçeler silinir.
const VERI = 'veri-v8';
const DOSYALAR = ['./', 'index.html', 'stil.css', 'metin.js', 'app.js', 'manifest.json', 'icon.svg', 'icon-192.png', 'apple-touch-icon.png',
  'veri/istanbul/index.json', 'veri/istanbul/noktalar.json', 'veri/istanbul/mahalleler.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(KABUK).then(c => c.addAll(DOSYALAR.map(d => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

// Aynı adresteki başka sitelerin kayıtlarına dokunma; yalnızca kendi eski sürümlerini sil.
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(x => /^(kabuk|veri)-/.test(x) && x !== KABUK && x !== VERI).map(x => caches.delete(x))))
    .then(() => self.clients.claim()));
});

// Önce hafızadan ver, arkada yenisini indir.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const ad = e.request.url.includes('/veri/') ? VERI : KABUK;
  e.respondWith((async () => {
    const eski = await caches.match(e.request, { ignoreSearch: true });
    const yeni = fetch(e.request).then(async r => {
      if (r.ok) (await caches.open(ad)).put(e.request, r.clone());
      return r;
    });
    if (eski) { e.waitUntil(yeni.catch(() => {})); return eski; }
    return yeni.catch(async () => e.request.mode === 'navigate'
      ? caches.match('index.html') : Response.error());
  })());
});
