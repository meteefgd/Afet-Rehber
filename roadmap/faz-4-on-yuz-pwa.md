# Faz 4: Ön Yüz ve PWA

**Hafta:** H2-H3 | **Süre:** 16 saat (Mete 8, Hamza 8)

## Amaç
Vatandaşın kullandığı her şeyi internet kesikken de çalışır hale getirmek. Projenin asıl değeri bu fazda.

## Ön koşul
areas.example.json (H2’de gerçek veri beklemeden başlanır).

## Mete görevleri (8 saat)

### 4.1 Veri yükleme ve filtreleme (2 saat, H2)
- [ ] areas.json oku; mahalle, engelli erişimi, su, açık alan filtreleri.
- **Bitti sayılır:** Sonuç 1 saniyenin altında

### 4.3 Afet çantası (2 saat, H3)
- [ ] 18 madde, yüzde göstergesi, localStorage (try/catch ile).
- **Bitti sayılır:** Sayfa yenilenince işaretler duruyor

### 4.4 Service Worker ve manifest (3 saat, H3)
- [ ] Uygulama dosyaları ve areas.json önbellekte; sürüm numarasıyla güncelleme.
- **Bitti sayılır:** Uçak modunda açılıyor

### 4.5 Bildirim formunu API’ye bağlama (1 saat, H3)
- [ ] Çevrimdışıyken kullanıcıya gönderilemediğini söyle.
- **Bitti sayılır:** Kayıt veritabanına düşüyor

## Hamza görevleri (8 saat)

### 4.2 Liste arayüzü (2 saat, H2)
- [ ] Alan kartları ve filtre düğmeleri, son doğrulama tarihi görünür.
- **Bitti sayılır:** Telefonda taşma yok

### 4.6 İlk yardım kartları (2 saat, H3)
- [ ] Faz 1’de doğrulanan metinler; uyarı notu ve kaynak.
- **Bitti sayılır:** Çevrimdışı okunuyor

### 4.7 Yazdırılabilir acil kart (2 saat, H3)
- [ ] Bilgiler yalnızca tarayıcıda; yazdırma CSS’i ile tek A4.
- **Bitti sayılır:** Gerçek yazıcıda tek sayfa

### 4.8 Büyük yazı ve kontrast (1 saat, H3)
- [ ] %125 yazı modu, en az 4.5:1 kontrast.
- **Bitti sayılır:** Büyük modda bozulma yok

### 4.9 Harita bağlantısı ve mobil düzen (1 saat, H3)
- [ ] Her alana “Haritada aç” bağlantısı ve yazılı koordinat.
- **Bitti sayılır:** İki farklı telefonda çalışıyor

## Teslimatlar
- frontend/
- Service Worker, manifest

## Riskler
| Risk | Önlem |
|---|---|
| Eski veri önbellekte kalır | Sürüm numarası kullan, veri tarihini ekranda göster. |
| İlk yükleme 500 KB’ı aşar | Harici kütüphane ve büyük görsel ekleme. |

## Fazdan çıkış kriteri
Uçak modunda liste, çanta, ilk yardım ve acil kart çalışıyor.

[Ana yol haritasına dön](roadmap.md)
