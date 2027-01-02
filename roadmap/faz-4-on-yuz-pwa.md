# Faz 4: Ön Yüz ve Çevrimdışı Çalışma

**Hafta:** H2-H3 | **Ortalama süre:** 8 saat (Mete 8) | **Durum:** Tamamlandı

## Amaç
Vatandaşın kullandığı her şeyi internet kesikken de çalışır hale getirmek.

## Ön koşul
Faz 3 ilçe dosyaları.

## Mete görevleri (8 saat)

### 4.1 Arama ve en yakın alan (1,5 saat, H2)
- [x] İlçe, mahalle, ad araması ve kuş uçuşu uzaklık hesabı.
- **Bitti sayılır:** En yakın 5 alan listeleniyor

### 4.2 Nokta haritası (1 saat, H2)
- [x] Alanları harita sunucusu olmadan çiz.
- **Bitti sayılır:** İnternetsiz açılıyor

### 4.3 Service Worker (1,5 saat, H3)
- [x] Site dosyalarını ve açılan ilçeleri sakla.
- **Bitti sayılır:** Tarayıcıda bağlantı kesikken açılıyor

### 4.4 Çanta ve ilk yardım (1 saat, H3)
- [x] 18 madde, yüzde göstergesi, 6 kart.
- **Bitti sayılır:** Yenileyince işaretler duruyor

### 4.5 Acil durum kartı (1 saat, H3)
- [x] 3 alan, değiştirme paneli, yazdırma düzeni.
- **Bitti sayılır:** PDF çıktısı tek A4

### 4.6 Dil ve görünüm (2 saat, H3)
- [x] İngilizce, gece modu, büyük yazı, kontrast, yasal bölüm.
- **Bitti sayılır:** 360 piksel ekranda taşma yok

## Hamza görevleri

### 4.7 Konum araması ve iPhone paketleri (süresi planda ayrılmadı, H4)
- [x] İstanbul dışında çalışan konum aramasını ve iPhone simgesini depoya yükle.
- **Bitti sayılır:** İki özellik canlı sitede

## Teslimatlar
- `docs/` (Sürüm 1)

## Sonuç
- Site [yayında](https://meteefgd.github.io/Afet-Rehber/) ve tarayıcıda bağlantı kesikken açılıyor.
- İlk açılış ve en büyük ilçe toplam yaklaşık 311 KB (sınır 500 KB).
- 360, 390 ve 720 piksel genişlikte yatay taşma yok.
- **Kanıt:** [Site kaynak kodu](../docs)

## Riskler
| Risk | Önlem |
|---|---|
| Eski dosya önbellekte kalır | `sw.js` içindeki sürüm numarasını artır. |
| Site ağırlaşır | Dış kütüphane ekleme; ilk açılış ve bir ilçe 500 KB altında kalsın (ölçülen: yaklaşık 311 KB). |

## Fazdan çıkış kriteri
Dört bölüm tarayıcıda internetsiz çalışıyor.

[Ana yol haritasına dön](roadmap.md)
