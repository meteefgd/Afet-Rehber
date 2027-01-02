# AFET-REHBER Yol Haritası

6 faz, 4 hafta, 2 kişi. Planlanan toplam süre ortalama 32 saattir. Her fazın görevleri, sorumluları, çıktıları, riskleri ve sonuçları kendi dosyasındadır.

## Fazlar

| Faz | Hafta | Mete (ort. saat) | Hamza (ort. saat) | Ana çıktı | Durum |
|---|---|---|---|---|---|
| [Faz 1: Kapsam ve Veri Araştırması](faz-1-kapsam-saha-verisi.md) | H1 | 5 | - | Kapsam tablosu, veri kaynağı | Tamamlandı |
| [Faz 2: Tasarım ve Mimari](faz-2-tasarim-mimari.md) | H1 | 1,5 | 1,5 | Ekran akışı, ilk prototip | Tamamlandı |
| [Faz 3: Veri Hazırlama ve Veritabanı Tasarımı](faz-3-veritabani-api.md) | H2 | 6 | - | 39 ilçe dosyası, şema | Tamamlandı |
| [Faz 4: Ön Yüz ve Çevrimdışı Çalışma](faz-4-on-yuz-pwa.md) | H2-H3 | 8 | - | Çalışan site | Tamamlandı |
| [Faz 5: Güvenlik ve Kullanıcı Testi](faz-5-guvenlik-test.md) | H3-H4 | 4 | 2 | Test sonuçları | Tamamlandı |
| [Faz 6: Yayın ve Sunum](faz-6-yayin-sunum.md) | H4 | 2,5 | 1,5 | Canlı site, rapor, sunum | Sürüyor |
| **Toplam** | 4 hafta | **27** | **5** | | |

Saatler, planlanan sürelerin görev sorumlusuna göre toplamıdır. Sonradan eklenen işler (3.5, 4.7, 6.7-6.13) toplama dahil değildir.

## Zaman çizelgesi

| Faz | H1 | H2 | H3 | H4 |
|---|:-:|:-:|:-:|:-:|
| 1. Kapsam ve veri | ■ | | | |
| 2. Tasarım | ■ | | | |
| 3. Veri ve veritabanı | | ■ | | |
| 4. Ön yüz ve çevrimdışı | | ■ | ■ | |
| 5. Test | | | ■ | ■ |
| 6. Yayın ve sunum | | | | ■ |

## Fazların bağlantısı

```mermaid
flowchart LR
    F1[1. Kapsam ve veri] --> F2[2. Tasarım]
    F2 --> F3[3. Veri ve veritabanı]
    F3 --> F4[4. Ön yüz]
    F4 --> F5[5. Test]
    F5 --> F6[6. Yayın ve sunum]
```

## Görev dağılımı
Tamamlanan işler depo kayıtlarına göre, kalan işler eşit sayıda dağıtılmıştır.

| Üye | Ana sorumluluk |
|---|---|
| Mete Gündoğdu | Kapsam, veri kaynağı, ilçe dosyaları, konum denetimi, veritabanı tasarımı, arama, harita, çevrimdışı çalışma, çanta, ilk yardım, aile kartı, dil ve görünüm, e-Devlet karşılaştırması, yayın |
| Hamza Uludağ | Ekran akışı, renk seçimi, ilk prototip, ilk şema ve API taslağı, konum araması ve iPhone paketleri, raporun son hali |
| Birlikte | Kullanıcı testi, rapor, sunum |

## Son hafta işleri
- [x] İki telefonda uçak modu testi (5.4)
- [x] 50 alanın e-Devlet karşılaştırması (5.1)
- [x] Canlı sitenin telefonda kontrolü (6.2)
- [x] Hızlı arama (6.7) ve veri notu (6.8)
- [x] Veritabanı belgesi (6.10) ve ekran görüntüleri (6.11)
- [x] Kroki (6.12) ve enkaz düdüğü (6.13), Android telefonda denendi
- [x] Sürüm yayını (6.9)

| Mete | Hamza |
|---|---|
| Sunum: veri ve mimari (6.3) | Sunum: arayüz (6.6) |
| Kroki ve düdüğün iPhone'da denenmesi (6.12, 6.13) | Raporun son hali (6.5) |

## Çalışma kuralları
- Çıkış kriteri sağlanmadan faz "bitti" sayılmaz.
- Bir iş 2 saatten fazla takılırsa diğer üyeye haber verilir.
- Ölçülmeyen sonuç yazılmaz.
- Değişiklik ayrı branch'te yapılır, pull request ile `main`'e alınır.

## Sürüm 2 (bu 4 haftaya dahil değil)
İleri yaşta katılımcılarla test, Bluetooth ile internetsiz mesajlaşma (ayrı telefon uygulaması), saha bildirimi, gönüllü ve yönetici girişi, API ve veritabanı, engelli erişimi ve su filtreleri, Arapça, yeni iller.
