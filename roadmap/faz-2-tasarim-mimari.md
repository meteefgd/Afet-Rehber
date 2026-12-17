# Faz 2: Tasarım ve Mimari

**Hafta:** H1 | **Süre:** 6 saat (Mete 3, Hamza 3)

## Amaç
Kod yazmadan önce veri yapısını ve ekranları dondurmak. Sonradan değişen şema iki kişinin işini birden bozar.

## Ön koşul
Faz 1 listesi.

## Mete görevleri (3 saat)

### 2.1 Veri modeli (2 saat, H1)
- [ ] Rapordaki 4 tabloya aşağıdaki ek sütunları ekle, SQL dosyası yaz.
- **Bitti sayılır:** schema.sql hatasız çalışıyor

### 2.2 JSON ve API sözleşmesi (1 saat, H1)
- [ ] areas.json örneğini ve uç noktaları yaz; Hamza ile birlikte kontrol et.
- **Bitti sayılır:** İkiniz de onayladınız

## Hamza görevleri (3 saat)

### 2.3 Ekran akışı (2 saat, H1)
- [ ] Dört ekran: alanlar, çanta, ilk yardım, acil kart. Önce telefon genişliği.
- **Bitti sayılır:** Ana sayfadan alana en fazla 2 tık

### 2.4 Depo ve ilk yayın (1 saat, H1)
- [ ] GitHub deposu, frontend/, backend/, veri/ klasörleri; boş sayfayı yayınla.
- **Bitti sayılır:** Canlı bağlantı açılıyor

## Ek sütunlar
- `assembly_areas`: `is_open_area`, `has_lighting`, `has_generator`, `area_m2`
- `field_reports`: `created_at`; `reviewed_by` boş olabilir (`photo_url` Sürüm 2)
- `volunteers_admins`: `district_id`

## API sözleşmesi
| Metot | Yol | Kim | İş |
|---|---|---|---|
| GET | /api/areas | Herkes | Alan listesi |
| POST | /api/reports | Herkes | Saha bildirimi (PENDING) |
| POST | /api/login | Yönetici | Giriş |
| GET | /api/reports | Yönetici | Bekleyen bildirimler |
| PATCH | /api/reports/{id} | Yönetici | Onay / ret |

## Teslimatlar
- backend/schema.sql
- veri/areas.example.json
- Ekran taslakları
- Canlı boş site

## Riskler
| Risk | Önlem |
|---|---|
| Tasarım uzar | Dört ekranla sınırlı kal; animasyon yok. |

## Fazdan çıkış kriteri
Veri yapısı donduruldu, boş site canlıda.

[Ana yol haritasına dön](roadmap.md)
