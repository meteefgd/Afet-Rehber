'use strict';
{
const $ = id => document.getElementById(id);
const YOL = 'veri/istanbul/';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const oku = (k, y) => { try { return JSON.parse(localStorage.getItem(k)) ?? y; } catch { return y; } };
const yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* depolama kapalı */ } };
const kucuk = s => s.toLocaleLowerCase('tr');

/* ---------- Dil (metinler metin.js içinde) ---------- */
let dil = oku('ar-dil', 'tr') === 'en' ? 'en' : 'tr';
const t = (k, ...v) => v.reduce((s, x, i) => s.replaceAll('{' + i + '}', x), METIN[dil][k] ?? METIN.tr[k] ?? k);
function sabitMetin() {
  document.documentElement.lang = dil;
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
  document.querySelectorAll('[data-th]').forEach(e => { e.innerHTML = t(e.dataset.th); });
  document.querySelectorAll('[data-tp]').forEach(e => { e.placeholder = t(e.dataset.tp); });
  document.querySelectorAll('[data-ta]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.ta)); });
  $('dil').textContent = dil === 'tr' ? 'EN' : 'TR'; $('dil').lang = dil === 'tr' ? 'en' : 'tr';
  $('dil').setAttribute('aria-label', dil === 'tr' ? 'Switch to English' : 'Türkçeye geç');
  const acik = [...document.querySelectorAll('#yasal details')].map(d => d.open);
  $('yasal').innerHTML = YASAL[dil].map(([b, m], i) => `<details${acik[i] ? ' open' : ''}><summary>${b}</summary>${m}</details>`).join('');
}
$('dil').onclick = () => {
  dil = dil === 'tr' ? 'en' : 'tr'; yaz('ar-dil', dil);
  sabitMetin(); gorunum(); agDurumu(); kurCiz(); cantaCiz(); yardimCiz(); yerCiz(); $('yermesaj').textContent = ''; $('mesaj').textContent = $('inmesaj').textContent = '';
  $('ilce').options[0].textContent = t('ilcesec'); $('mahalle').options[0].textContent = t('tummah');
  basliklar(); listele(); ciz(); oner();
};

/* ---------- Bölümler ---------- */
const BOLUM = ['alanlar', 'canta', 'ilkyardim', 'kart', 'duduk'];
function bolumAc() {
  const h = location.hash.slice(1), b = BOLUM.includes(h) ? h : 'alanlar';
  BOLUM.forEach(x => { $('s-' + x).hidden = x !== b; });
  document.querySelectorAll('nav a').forEach(a =>
    a.hash === '#' + b ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  scrollTo(0, 0);
  if (b === 'alanlar') ciz();
}
addEventListener('hashchange', bolumAc);

/* ---------- Görünüm ayarları ---------- */
[['buyuk', 'buyuk'], ['kontrast', 'hc']].forEach(([id, sinif]) => {
  const uygula = v => { document.documentElement.classList.toggle(sinif, v); $(id).setAttribute('aria-pressed', v); };
  uygula(oku('ar2-' + id, false));
  $(id).onclick = () => { const v = $(id).getAttribute('aria-pressed') !== 'true'; uygula(v); yaz('ar2-' + id, v); gorunum(); };
});
const RENK = { lacivert: '#101c33', mavi: '#16557f', yesil: '#1f5f41', gri: '#3d4146' };
let mod = oku('ar2-mod', 'gunduz') === 'gece' ? 'gece' : 'gunduz', renk = oku('ar2-renk', 'lacivert');
if (!(renk in RENK)) renk = 'lacivert';
function gorunum() {
  const k = document.documentElement, hc = k.classList.contains('hc');
  k.dataset.mod = mod; k.dataset.renk = renk;
  const gece = mod === 'gece';
  $('mod').innerHTML = (gece
    ? '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>') + t(gece ? 'gunduz' : 'gece');
  $('mod').setAttribute('aria-label', t(gece ? 'gunduzegec' : 'geceyegec'));
  document.querySelector('meta[name=theme-color]').content = hc ? '#000000' : RENK[renk];
  $('renkler').innerHTML = Object.entries(RENK).map(([a, r]) => `<button type="button" data-r="${a}" aria-pressed="${a === renk && !hc}"><i style="background:${r}"></i>${t(a)}</button>`).join('');
  ciz();
}
$('mod').onclick = () => { mod = mod === 'gece' ? 'gunduz' : 'gece'; yaz('ar2-mod', mod); gorunum(); };
$('renk').onclick = () => $('gorunum').showModal();
$('renkler').onclick = e => { const b = e.target.closest('button'); if (b) { if (document.documentElement.classList.contains('hc')) $('kontrast').click(); renk = b.dataset.r; yaz('ar2-renk', renk); gorunum(); $('renkler').querySelector(`[data-r=${renk}]`).focus(); } };
$('gorkapat').onclick = () => $('gorunum').close();
$('gorunum').onclick = e => { if (e.target === e.currentTarget) e.currentTarget.close(); };
function agDurumu() {
  $('ag').textContent = t(navigator.onLine ? 'cevrimici' : 'cevrimdisi');
  $('ag').classList.toggle('yok', !navigator.onLine);
}
addEventListener('online', agDurumu); addEventListener('offline', agDurumu); agDurumu();

/* ---------- Toplanma alanları ---------- */
let dizin = [], noktalar = {}, ilce = '', alanlar = [], secili = null, konum = null, yakinlar = null;
const bellek = {};
const getir = async d => { const r = await fetch(YOL + d); if (!r.ok) throw new Error(d); return r.json(); };
const ilceVerisi = async ad => bellek[ad] ??= (await getir(dizin.find(x => x.county_name === ad).file)).areas;

function metre(a, b, c, d) {
  const r = Math.PI / 180, h = Math.sin((c - a) * r / 2) ** 2 +
    Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2;
  return 12742000 * Math.asin(Math.sqrt(h));
}
const uzaklik = m => m < 1000 ? Math.round(m / 10) * 10 + ' m' : (m / 1000).toLocaleString(dil, { maximumFractionDigits: 1, minimumFractionDigits: 1 }) + ' km';

const kart = (a, m) => `<article class="alan${a.area_id === secili ? ' secili' : ''}" id="a${+a.area_id}">
  <h3>${esc(a.name)}</h3>
  <p>${esc(a.district.neighborhood_name)}, ${esc(a.district.county_name)}</p>
  ${m == null ? '' : `<p class="uz">${t('kus', uzaklik(m))}</p>`}
  <p>${t('koordinat')}: ${+a.latitude}, ${+a.longitude}</p>
  <div><a class="dugme" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${+a.latitude},${+a.longitude}">${t('haritadaac')}</a>
  <button type="button" data-kart="${+a.area_id}">${t('kartaekle')}</button>
  <button type="button" data-kroki="${+a.area_id}" aria-expanded="false" class="krokid">${t('kroki')}</button></div></article>`;

/* ---------- Kroki: sokak haritası yalnızca istenince OpenStreetMap'ten gelir ---------- */
const KAROLAR = (z, x, y) => `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
const YON = (a, b) => { const k = Math.cos(a.latitude * Math.PI / 180); return (Math.round(Math.atan2((b[2] - a.longitude) * k, b[1] - a.latitude) / (Math.PI / 4)) + 8) % 8; };
function krokiYerel(f, a) {
  const y = Object.entries(noktalar).flatMap(([i, L]) => L.map(n => [metre(a.latitude, a.longitude, n[1], n[2]), i, n])).filter(x => x[2][0] !== a.area_id).sort((p, q) => p[0] - q[0]).slice(0, 4);
  f.innerHTML = `<p>${t('krokiyok')}</p><ul></ul>`;
  Promise.all(y.map(async ([m, i, n]) => { try { const o = (await ilceVerisi(i)).find(x => x.area_id === n[0]); return `<li>${esc(t('krokitarif', o.name, uzaklik(m), t('yonler').split(',')[YON(a, n)]))}</li>`; } catch { return ''; } }))
    .then(s => { f.querySelector('ul').innerHTML = s.join(''); });
}
function kroki(kart, a) {
  const f = document.createElement('figure'); f.className = 'kroki'; kart.append(f);
  if (!navigator.onLine) { krokiYerel(f, a); return; }
  const z = 17, G = f.clientWidth, Y = 240, N = 2 ** z, r = a.latitude * Math.PI / 180;
  const X = (a.longitude + 180) / 360 * N * 256, T = (1 - Math.asinh(Math.tan(r)) / Math.PI) / 2 * N * 256, sol = X - G / 2, ust = T - Y / 2;
  let s = '';
  for (let x = Math.floor(sol / 256); x * 256 < sol + G; x++) for (let y = Math.floor(ust / 256); y * 256 < ust + Y; y++) s += `<img alt="" src="${KAROLAR(z, x, y)}" width="256" height="256" style="left:${Math.round(x * 256 - sol)}px;top:${Math.round(y * 256 - ust)}px">`;
  const px = 50 / (156543.034 * Math.cos(r) / N);
  f.innerHTML = `<div class="karo" role="img" aria-label="${esc(t('krokiad', a.name))}" style="height:${Y}px">${s}
    <svg class="igne" viewBox="0 0 24 32" aria-hidden="true"><path d="M12 1a11 11 0 0 0-11 11c0 8 11 19 11 19s11-11 11-19A11 11 0 0 0 12 1z" fill="#c81e1e" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="#fff"/></svg>
    <span class="kolcek" style="width:${Math.round(px)}px">50 m</span><span class="kkuzey" aria-hidden="true">↑ ${t('kuzey')}</span>
    <small>© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> ${t('krokikatki')}</small></div>
    <a class="dugme" target="_blank" rel="noopener" href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${+a.latitude},${+a.longitude}">${t('sokak')}</a>`;
  let hata = 0;
  f.querySelectorAll('img').forEach((g, i, L) => { g.onerror = () => { g.remove(); if (++hata === L.length) krokiYerel(f, a); }; });
}

function listele() {
  const L = $('liste');
  if (yakinlar) { L.innerHTML = `<h2>${t('enyakin', yakinlar.length)}</h2>${yakinlar[0][0] > 50000 ? `<p class="uzak">${t('konumdis', uzaklik(yakinlar[0][0]))} ${bag(EDEVLET, 'e-Devlet')}</p>` : ''}<div class="alanlar">${yakinlar.map(([m, a]) => kart(a, m)).join('')}</div>`; return; }
  if (!ilce) {
    L.innerHTML = `<div class="ilceler">${dizin.map(x => `<button type="button" data-ilce="${esc(x.county_name)}">${esc(x.county_name)} <span>${+x.count}</span></button>`).join('')}</div>`;
    return;
  }
  const mh = $('mahalle').value, q = kucuk($('ara').value.trim()), grup = {};
  const s = alanlar.filter(a => (!mh || a.district.neighborhood_name === mh) && (!q || kucuk(a.name).includes(q)));
  s.forEach(a => (grup[a.district.neighborhood_name] ??= []).push(a));
  $('mesaj').textContent = s.length ? t('listeleniyor', s.length) : t('bulunamadi');
  L.innerHTML = Object.keys(grup).sort((a, b) => a.localeCompare(b, 'tr')).map(m =>
    `<h2>${esc(m)}</h2><div class="alanlar">${grup[m].map(a => kart(a)).join('')}</div>`).join('');
}

const mahalleler = () => [...new Set(alanlar.map(a => a.district.neighborhood_name))].sort((a, b) => a.localeCompare(b, 'tr'));
function basliklar() {
  $('baslik').textContent = ilce ? t('ilcebas', ilce) : t('bul');
  $('alt').textContent = ilce ? t('ilcealt', mahalleler().length, alanlar.length) : t('bulalt');
}

async function ilceSec(ad, alanId) {
  yakinlar = null; secili = alanId ?? null; $('mesaj').textContent = '';
  if (ad) {
    try { alanlar = await ilceVerisi(ad); }
    catch { $('mesaj').textContent = t('kayitsiz', ad); $('ilce').value = ilce; return; }
  } else alanlar = [];
  ilce = ad; yaz('ar-ilce', ad); $('ilce').value = ad;
  const m = mahalleler();
  $('mahalle').innerHTML = `<option value="">${t('tummah')}</option>` + m.map(x => `<option>${esc(x)}</option>`).join('');
  $('mahalle').disabled = $('ara').disabled = !ad; $('ara').value = '';
  basliklar();
  $('geri').hidden = !ad;
  listele(); ciz();
  if (alanId) $('a' + alanId)?.scrollIntoView({ block: 'center' });
}

/* Hızlı arama: mahalle ya da ilçe adı. Türkçe harf ve büyük-küçük ayrımı yapmaz (sisli = Şişli). */
let adlar = [];
const sade = s => kucuk(s).replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
function adlariKur(m) {
  adlar = Object.entries(m).flatMap(([i, L]) => [{ i, m: '', n: dizin.find(x => x.county_name === i).count, s: sade(i), t: sade(i) },
    ...Object.entries(L).map(([a, n]) => ({ i, m: a, n, s: sade(a), t: sade(a + ' ' + i) }))])
    .concat(Object.entries(SEMT).map(([g, i]) => ({ i, m: '', g, n: dizin.find(x => x.county_name === i).count, s: sade(g), t: sade(g + ' ' + i) })));
  $('hizli').disabled = false;
}
/* İki ad arasındaki harf farkı: tek harf hatasında (uskudarr) yine öneri çıksın diye. */
function harfFarki(a, b) {
  let o = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const s = [i]; for (let j = 1; j <= b.length; j++) s[j] = Math.min(o[j] + 1, s[j - 1] + 1, o[j - 1] + (a[i - 1] !== b[j - 1])); o = s; }
  return o[b.length];
}
function oner() {
  const q = sade($('hizli').value), k = q.split(' ');
  const puan = x => (x.s === q ? 0 : x.s.startsWith(q) ? 2 : x.s.includes(' ' + q) ? 4 : 6) + (x.m || x.g ? 1 : 0);
  const hepsi = q.length < 2 ? [] : adlar.filter(x => k.every(p => (' ' + x.t).includes(' ' + p))).sort((x, y) => puan(x) - puan(y) || x.s.localeCompare(y.s) || x.i.localeCompare(y.i, 'tr')), yakin = hepsi.length || q.length < 4 ? [] : adlar.filter(x => Math.abs(x.s.length - q.length) < 3 && harfFarki(x.s, q) <= (q.length > 6 ? 2 : 1)).sort((x, y) => harfFarki(x.s, q) - harfFarki(y.s, q) || !!x.m - !!y.m).slice(0, 4), s = hepsi.length ? hepsi.slice(0, 8) : yakin;
  $('oneri').innerHTML = (yakin.length ? `<li>${t('hizlibenzer')}</li>` : '') + s.map(x => `<li><button type="button" data-i="${esc(x.i)}" data-m="${esc(x.m)}">${esc(x.g || x.m || x.i)} <span>${x.g ? t('onerisemt', esc(x.i), x.n) : x.m ? t('onerimah', esc(x.i), x.n) : t('oneriilce', x.n)}</span></button></li>`).join('') + (hepsi.length > 8 ? `<li>${t('hizlicok')}</li>` : '')
    || (q.length < 2 ? '' : `<li>${t('hizliyok')}</li>`);
  $('oneri').hidden = q.length < 2;
  $('hizlisay').textContent = s.length ? t('hizlisay', s.length) : '';
}
$('hizli').oninput = oner;
$('hizli').onkeydown = e => { if (e.key === 'Enter') $('oneri').querySelector('button')?.click(); };
$('oneri').onclick = async e => {
  const b = e.target.closest('button'); if (!b) return;
  const { i, m } = b.dataset;
  await ilceSec(i);
  if (ilce !== i) return;
  $('hizli').value = ''; oner(); $('hizli').blur();
  if (m) { $('mahalle').value = m; listele(); ciz(); }
  $('mesaj').scrollIntoView({ block: 'start' });
};

$('ilce').onchange = e => ilceSec(e.target.value);
$('geri').onclick = () => ilceSec('');
$('mahalle').onchange = () => { yakinlar = null; listele(); ciz(); };
$('ara').oninput = () => { yakinlar = null; listele(); };
$('liste').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.ilce) { ilceSec(b.dataset.ilce); scrollTo(0, 0); return; }
  const id = +(b.dataset.kart || b.dataset.kroki);
  const a = alanlar.find(x => x.area_id === id) || yakinlar?.map(x => x[1]).find(x => x.area_id === id);
  if (b.dataset.kroki) {
    const k = b.closest('.alan'), f = k.querySelector('.kroki');
    f ? f.remove() : kroki(k, a);
    b.textContent = t(f ? 'kroki' : 'krokigizle'); b.setAttribute('aria-expanded', !f);
    return;
  }
  kartaEkle(`${a.name}, ${a.district.neighborhood_name} (${a.latitude}, ${a.longitude})`, b);
};

/* Kartta 3 yer var; doluysa hangisinin değişeceği sorulur. */
const YER = ['k-alan1', 'k-alan2', 'k-alan3'];
function kartaEkle(metin, dugme) {
  const koy = i => { $(YER[i]).value = metin; onizle(); dugme.textContent = t('eklendi', i + 1); };
  const var_ = YER.findIndex(y => $(y).value === metin);
  if (var_ >= 0) { dugme.textContent = t('zaten', var_ + 1); return; }
  const bos = YER.findIndex(y => !$(y).value.trim());
  if (bos >= 0) { koy(bos); return; }
  $('yenialan').textContent = metin.replace(/ \([^()]*\)$/, '');
  $('secenek').innerHTML = YER.map((y, i) => `<button type="button" data-i="${i}"><b>${i + 1}</b><span>${esc($(y).value.replace(/ \([^()]*\)$/, ''))}</span></button>`).join('');
  $('secenek').onclick = e => { const s = e.target.closest('button'); if (s) { koy(+s.dataset.i); $('degistir').close(); } };
  $('degistir').showModal();
}
$('vazgec').onclick = () => $('degistir').close();
$('degistir').onclick = e => { if (e.target === e.currentTarget) e.currentTarget.close(); };

$('yakin').onclick = () => {
  if (!navigator.geolocation) { $('mesaj').textContent = t('konumyok'); return; }
  $('mesaj').textContent = t('konumal');
  navigator.geolocation.getCurrentPosition(async p => {
    const { latitude: a, longitude: b } = p.coords;
    const s = Object.entries(noktalar).flatMap(([i, L]) => L.map(n => [metre(a, b, n[1], n[2]), i, n[0]])).sort((x, y) => x[0] - y[0]).slice(0, 5);
    try {
      const sonuc = [];
      for (const [m, i, id] of s) sonuc.push([m, (await ilceVerisi(i)).find(x => x.area_id === id)]);
      if (s[0][1] !== ilce) await ilceSec(s[0][1]);
      konum = [a, b]; yakinlar = sonuc; secili = s[0][2];
      $('mesaj').textContent = t('konumgizli');
      listele(); ciz();
      document.querySelector('#liste h2').scrollIntoView({ behavior: 'smooth' });
    } catch { $('mesaj').textContent = t('konumveri'); }
  }, () => { $('mesaj').textContent = t('konumhata'); }, { timeout: 15000, maximumAge: 60000 });
};

$('indir').onclick = async () => {
  if (!navigator.serviceWorker?.controller) {
    $('inmesaj').textContent = t('inkapali'); return;
  }
  try {
    let n = 0;
    for (const x of dizin) { await ilceVerisi(x.county_name); await fetch(YOL + x.file); $('inmesaj').textContent = t('inilce', ++n, dizin.length); }
    $('inmesaj').textContent = t('intamam');
  } catch { $('inmesaj').textContent = t('inhata'); }
};

/* ---------- Nokta haritası (internet gerektirmez) ---------- */
let izd = null;
function ciz() {
  const c = $('harita'), W = c.clientWidth, H = c.clientHeight, d = devicePixelRatio || 1;
  if (!W || !Object.keys(noktalar).length) return;
  c.width = W * d; c.height = H * d;
  const x = c.getContext('2d'); x.scale(d, d);
  const s = ilce ? noktalar[ilce] : Object.values(noktalar).flat();
  let a1 = 90, a2 = -90, b1 = 180, b2 = -180;
  s.forEach(([, a, b]) => { a1 = Math.min(a1, a); a2 = Math.max(a2, a); b1 = Math.min(b1, b); b2 = Math.max(b2, b); });
  const k = Math.cos(41.05 * Math.PI / 180), dar = W < 500, p = dar ? 16 : 28;
  const o = Math.min((W - 2 * p) / ((b2 - b1) * k), (H - 2 * p) / (a2 - a1)), ma = (a1 + a2) / 2, mb = (b1 + b2) / 2;
  izd = (a, b) => [W / 2 + (b - mb) * k * o, H / 2 - (a - ma) * o];
  const nokta = (a, b, r, renk) => { const [u, v] = izd(a, b); if (u < -9 || v < -9 || u > W + 9 || v > H + 9) return; x.fillStyle = renk; x.beginPath(); x.arc(u, v, r, 0, 7); x.fill(); };
  const vurgu = getComputedStyle(document.documentElement).getPropertyValue('--nokta').trim();
  const kr = dar ? .9 : 1.5;
  for (const [i, L] of Object.entries(noktalar)) if (i !== ilce) L.forEach(n => nokta(n[1], n[2], ilce ? (dar ? 1.2 : 2) : kr, ilce ? '#ffffff44' : mod === 'gece' ? '#aeb8c8' : '#ffffff'));
  const mh = $('mahalle').value, ids = mh && new Set(alanlar.filter(a => a.district.neighborhood_name === mh).map(a => a.area_id));
  if (ilce) noktalar[ilce].forEach(n => nokta(n[1], n[2], (ids && !ids.has(n[0]) ? 3 : 5) * (dar ? .7 : 1), ids && !ids.has(n[0]) ? '#ffffff8c' : vurgu));
  if (konum) { nokta(...konum, 9, '#fff'); nokta(...konum, 6, '#2f7bff'); }
  const sn = ilce && noktalar[ilce].find(n => n[0] === secili);
  if (sn) { nokta(sn[1], sn[2], 10, '#fff'); nokta(sn[1], sn[2], 7, '#04724d'); }
  const km = [20, 10, 5, 2, 1, .5].find(q => q / 111.2 * o < W * .3) ?? .5, cw = km / 111.2 * o;
  $('olcek').style.setProperty('--cubuk', Math.round(cw) + 'px');
  $('olcek').textContent = t('olcek', km.toLocaleString(dil));
}
$('harita').onclick = e => {
  if (!izd) return;
  const r = e.currentTarget.getBoundingClientRect(), u = e.clientX - r.left, v = e.clientY - r.top;
  let en = [30, null, null];
  for (const [i, L] of Object.entries(noktalar)) for (const n of L) {
    const [p, q] = izd(n[1], n[2]), m = Math.hypot(p - u, q - v); if (m < en[0]) en = [m, i, n[0]];
  }
  if (!en[1]) return;
  if (en[1] !== ilce) ilceSec(en[1]); else ilceSec(ilce, en[2]);
};
const izleyici = new ResizeObserver(ciz); izleyici.observe($('harita'));

/* ---------- Afet çantası: 18 madde ---------- */
let isaret = new Set(oku('ar-canta', []));
function cantaCiz() {
  $('cantaliste').innerHTML = Object.entries(CANTA).map(([g, L]) => `<fieldset><legend>${dil === 'tr' ? g : CANTA_EN[g]}</legend>${L.map(m =>
    `<label class="madde"><input type="checkbox" value="${esc(m)}"${isaret.has(m) ? ' checked' : ''}><span>${esc(dil === 'tr' ? m.replace('aile acil', 'acil') : CANTA_EN[m])}</span></label>`).join('')}</fieldset>`).join('');
  cantaSay();
}
function cantaSay() {
  const h = Object.values(CANTA).flat(), n = h.filter(m => isaret.has(m)).length, y = Math.round(n / h.length * 100);
  $('sayi').textContent = t('hazir', n, h.length, y); $('dolu').style.width = y + '%'; $('yuzde').textContent = dil === 'tr' ? '%' + y : y + '%';
}
$('cantaliste').onchange = e => { e.target.checked ? isaret.add(e.target.value) : isaret.delete(e.target.value); yaz('ar-canta', [...isaret]); cantaSay(); };
let sifirSay = 0;
$('sifirla').onclick = e => {
  if (!sifirSay) { sifirSay = setTimeout(() => { sifirSay = 0; $('sifirla').textContent = t('sifirla'); }, 4000); e.target.textContent = t('emin'); return; }
  clearTimeout(sifirSay); sifirSay = 0; isaret.clear(); yaz('ar-canta', []); e.target.textContent = t('sifirla'); cantaCiz();
};

/* ---------- İlk yardım (metinler metin.js içinde) ---------- */
function yardimCiz() {
  $('yardim').innerHTML = YARDIM[dil].map(([b, L, u], i) => `<article class="yk" id="y${i}" tabindex="-1"><h2>${esc(b)}</h2><ol>${L.map(m => `<li>${esc(m)}</li>`).join('')}</ol><p>${esc(u)}</p></article>`).join('');
  $('yardimsec').innerHTML = YARDIM_KISA[dil].map((a, i) => `<button type="button" data-y="${i}">${a}</button>`).join('');
}
$('yardimsec').onclick = e => { const b = e.target.closest('button'); if (b) { const k = $('y' + b.dataset.y); k.focus({ preventScroll: true }); k.scrollIntoView({ block: 'start' }); } };

/* ---------- Acil kart ---------- */
function onizle() {
  document.querySelectorAll('[data-k]').forEach(d => { d.textContent = $(d.dataset.k).value; });
  $('notsayfa').hidden = !['n-evrak', 'n-bakim', 'n-haber', 'n-not'].some(x => $(x).value.trim());
}
$('form').oninput = onizle;
$('form').onsubmit = e => e.preventDefault();
$('yazdir').onclick = () => print();

/* ---------- Başlat ---------- */
sabitMetin(); gorunum(); basliklar(); cantaCiz(); yardimCiz(); bolumAc();
(async () => {
  try {
    const [i, n, m] = await Promise.all([getir('index.json'), getir('noktalar.json'), getir('mahalleler.json')]);
    dizin = i.counties.sort((a, b) => a.county_name.localeCompare(b.county_name, 'tr')); noktalar = n;
    adlariKur(m);
    $('ilce').options[0].textContent = t('ilcesec');
    $('ilce').innerHTML += dizin.map(x => `<option>${esc(x.county_name)}</option>`).join('');
    const son = oku('ar-ilce', '');
    await ilceSec(dizin.some(x => x.county_name === son) ? son : '');
  } catch {
    $('mesaj').textContent = location.protocol === 'file:'
      ? t('dosya')
      : t('yuklenemedi');
  }
})();

/* ---------- Enkaz düdüğü: 3 kez çalar, 6 saniye susar ---------- */
const CALMA = [0, 1.4, 2.8], TUR = 9.8;
let duduk;
function dudukSesi() {
  const H = 22050, n = Math.round(H * TUR), v = new DataView(new ArrayBuffer(44 + n * 2));
  const yazi = (i, s) => [...s].forEach((c, k) => v.setUint8(i + k, c.charCodeAt(0)));
  yazi(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); yazi(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, H, true); v.setUint32(28, H * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); yazi(36, 'data'); v.setUint32(40, n * 2, true);
  let faz = 0;
  for (let i = 0; i < n; i++) {
    const s = i / H, b = CALMA.find(x => s >= x && s < x + 1);
    if (b == null) continue;
    faz += 2 * Math.PI * (3150 + 200 * Math.sin(2 * Math.PI * 22 * s)) / H;
    v.setInt16(44 + i * 2, 32000 * Math.tanh(3 * Math.sin(faz)) * Math.min(1, (s - b) / .01, (b + 1 - s) / .01), true);
  }
  const a = new Audio(URL.createObjectURL(new Blob([v], { type: 'audio/wav' }))); a.loop = true;
  return a;
}
function isik() {
  if (!$('calan').open) return;
  const s = duduk.currentTime;
  $('calan').classList.toggle('yanik', CALMA.some(x => s >= x && s < x + 1));
  requestAnimationFrame(isik);
}
$('dudukcal').onclick = async () => {
  $('dudukhata').textContent = '';
  // iPhone sessizdeyken de duyulması için (Safari 16.4 ve sonrası)
  try { navigator.audioSession.type = 'playback'; } catch { /* desteklenmiyor */ }
  duduk ||= dudukSesi(); duduk.currentTime = 0;
  try { await duduk.play(); $('calan').showModal(); isik(); } catch { $('dudukhata').textContent = t('dudukhata'); }
};
$('dudukdur').onclick = () => $('calan').close();
$('calan').onclose = () => { duduk.pause(); try { navigator.audioSession.type = 'auto'; } catch { /* desteklenmiyor */ } };

/* ---------- Konumu yakına SMS ile gönderme: mesajı telefon gönderir, site göndermez ---------- */
let yer = null;
function yerCiz() {
  $('yersonuc').hidden = !yer;
  if (!yer) return;
  const [a, b, hata, an] = yer, k = a ? a.toFixed(5) + ',' + b.toFixed(5) : '';
  const saat = a ? new Date(an).toLocaleTimeString('tr', { hour: '2-digit', minute: '2-digit' }) : '';
  $('yerkoor').innerHTML = a ? k.replace(',', ', ') + `<small>${t('yerhata', hata, saat)}</small>` : '';
  $('yersms').href = 'sms:?&body=' + encodeURIComponent(a ? t('yermetin', k, hata, saat) : t('yermetinsiz'));
}
$('yerbul').onclick = () => {
  const oldu = p => { yer = [p.coords.latitude, p.coords.longitude, Math.round(p.coords.accuracy), p.timestamp]; $('yermesaj').textContent = ''; yerCiz(); };
  const olmadi = () => { yer = [0]; $('yermesaj').textContent = t('yeryok'); yerCiz(); };
  if (!navigator.geolocation) { olmadi(); return; }
  $('yermesaj').textContent = t('yerara'); yer = null; yerCiz();
  // Önce hassas konum; gelmezse telefonun son 10 dakikada bildiği konum.
  navigator.geolocation.getCurrentPosition(oldu, e => {
    if (e.code === 1) { olmadi(); return; }
    navigator.geolocation.getCurrentPosition(oldu, olmadi, { maximumAge: 600000, timeout: 10000 });
  }, { enableHighAccuracy: true, timeout: 25000, maximumAge: 30000 });
};

/* ---------- Açılış ekranı: internet yokken ve yenilemede gösterilmez ---------- */
if (!navigator.onLine || performance.getEntriesByType('navigation')[0]?.type === 'reload') $('acilis').remove();

/* ---------- Ana ekrana ekleme uyarısı (yalnızca telefonda, eklenmemişse) ---------- */
const iosMu = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const androidMi = /Android/.test(navigator.userAgent);
const ekliMi = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
let kurSorusu = null;
function kurCiz() {
  $('kurmetin').textContent = t(iosMu ? 'kurios' : 'kurandroid');
  $('kurekle').hidden = !kurSorusu;
  $('kur').hidden = !(iosMu || androidMi) || ekliMi || !navigator.onLine || oku('ar-kur', false);
}
addEventListener('online', kurCiz); addEventListener('offline', kurCiz);
const kurKapat = () => { yaz('ar-kur', true); $('kur').hidden = true; };
addEventListener('beforeinstallprompt', e => { if (!androidMi) return; e.preventDefault(); kurSorusu = e; kurCiz(); });
addEventListener('appinstalled', kurKapat);
$('kurekle').onclick = () => { kurSorusu.prompt(); kurSorusu = null; $('kurekle').hidden = true; };
$('kurkapat').onclick = kurKapat;
kurCiz();

/* ---------- Güncelleme: yeni sürüm inince sayfa bir kez yenilenir ---------- */
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  let kullanildi = false, ilk = !navigator.serviceWorker.controller;
  ['click', 'input'].forEach(o => addEventListener(o, () => { kullanildi = true; }, { capture: true }));
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (ilk) { ilk = false; return; }
    // Kullanıcı bir şey yapmaya başladıysa yazdıkları silinmesin; karar ona kalır.
    if (kullanildi) $('yeni').hidden = false; else location.reload();
  });
  $('yenile').onclick = () => location.reload();
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
}
