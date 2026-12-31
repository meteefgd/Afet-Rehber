# Faz 3: Veri Hazırlama ve Veritabanı Tasarımı

**Hafta:** H2 | **Ortalama süre:** 6 saat (Mete 6) | **Durum:** Tamamlandı

## Amaç
Alan verisini siteye hazır hale getirmek, denetlemek ve Sürüm 2 veritabanını tasarlamak.

## Ön koşul
Faz 2 veri biçimi.

## Mete görevleri (6 saat)

### 3.1 İlçe dosyaları (1,5 saat, H2)
- [x] 5.599 alanı 39 ilçe dosyasına ayır.
- **Bitti sayılır:** Her dosya geçerli JSON

### 3.2 Veritabanı şeması (1,5 saat, H2)
- [x] 4 tabloyu, anahtarları ve kısıtları yaz.
- **Bitti sayılır:** `veritabani/schema.sql` raporla aynı

### 3.3 Konum denetimi (2 saat, H2)
- [x] Noktaları mahalle sınırlarıyla karşılaştır.
- **Bitti sayılır:** En az %95 uyum (sonuç: %96,2)

### 3.4 ER diyagramı (1 saat, H2)
- [x] Tablolar arası ilişkileri çiz.
- **Bitti sayılır:** Diyagram raporda ve depoda

## Hamza görevleri

### 3.5 İlk şema ve API taslağı (süresi planda ayrılmadı, H2)
- [x] Veritabanı şemasının ve API sözleşmesinin ilk halini yaz.
- **Bitti sayılır:** Taslak depoda ([23 Aralık 2026](https://github.com/meteefgd/Afet-Rehber/tree/4cc911d/Afet-Rehber-Faz2/backend))

## Teslimatlar
- `docs/veri/istanbul/`
- `veritabani/`
- `araclar/konum_kontrol.py`

## Sonuç
| Denetim sonucu | Alan | Oran |
|---|---|---|
| Mahallesinin içinde | 5.351 | %95,6 |
| Sınıra 300 metreden yakın | 37 | %0,7 |
| Karşılaştırılacak sınır yok | 144 | %2,6 |
| Elle incelenecek | 67 | %1,2 |
| **Toplam** | **5.599** | **%100** |

- **Kanıt:** [Denetim betiği](../araclar/konum_kontrol.py), [şema ve ER diyagramı](../veritabani/README.md)

## Riskler
| Risk | Önlem |
|---|---|
| Yanlış koordinat | Mahalle sınırı ve OpenStreetMap ile karşılaştır. |
| Sunucu işi takvimi aşar | API ve yönetici panelini Sürüm 2’ye bırak. |

## Fazdan çıkış kriteri
Veri denetlendi, şema hazır.

[Ana yol haritasına dön](roadmap.md)
