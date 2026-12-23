# Faz 3: Veritabanı ve API

**Hafta:** H2 | **Süre:** 12 saat (Mete 6, Hamza 6)

## Amaç
Doğrulanmış veriyi düzgün saklamak, bildirim almak ve onaylamak. Backend: FastAPI (rapordaki iki seçenekten biri), geliştirmede SQLite, canlıda PostgreSQL.

## Ön koşul
Faz 2 şeması ve sözleşmesi.

## Mete görevleri (6 saat)

### 3.1 Tabloları kurma (2 saat, H2)
- [ ] schema.sql ile tabloları oluştur, yabancı anahtarları test et.
- **Bitti sayılır:** Hatalı district_id reddediliyor

### 3.2 Alan ve bildirim uç noktaları (3 saat, H2)
- [ ] GET /api/areas, POST /api/reports; girdi uzunluk ve tür kontrolü.
- **Bitti sayılır:** Geçersiz istek 4xx dönüyor

### 3.3 Yönetici girişi (1 saat, H2)
- [ ] bcrypt ile parola, oturum süresi, deneme sınırı. Parola ve anahtarlar depoya girmez.
- **Bitti sayılır:** Girişsiz onay isteği reddediliyor

## Hamza görevleri (6 saat)

### 3.4 Veri girişi ve çapraz kontrol (2 saat, H2)
- [ ] CSV’yi veritabanına aktar; koordinatları haritada tek tek aç.
- **Bitti sayılır:** Tüm noktalar doğru yerde

### 3.5 JSON dışa aktarım betiği (1 saat, H2)
- [ ] Veritabanından veri/areas.json üret, last_verified_at dahil.
- **Bitti sayılır:** Tek komutla üretiliyor

### 3.6 Yönetici onay ekranı (3 saat, H2)
- [ ] Giriş, bekleyenler listesi, onayla / reddet. Metinler HTML olarak yorumlanmasın.
- **Bitti sayılır:** Bildirim PENDING → APPROVED oluyor

## Teslimatlar
- backend/ (API)
- Yönetici sayfası
- veri/areas.json

## Riskler
| Risk | Önlem |
|---|---|
| Render ücretsiz web servisi 15 dk boşta uyur | Ziyaretçi sayfası API’ye değil areas.json dosyasına bağlansın. |
| Render ücretsiz Postgres 30 günde sona erer | Kalıcı ücretsiz seçeneği bu fazın başında seç ve limitlerini oku. |

## Fazdan çıkış kriteri
Bildirim gönderilip onaylanabiliyor; areas.json üretiliyor.

[Ana yol haritasına dön](roadmap.md)
