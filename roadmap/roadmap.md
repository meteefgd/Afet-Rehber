# AFET-REHBER Yol Haritası

6 faz, 4 hafta, 2 kişi. Her üye haftada ortalama 4 saat, toplam ortalama 16 saat ayırır. Her fazın görevleri, sorumluları, çıktıları, riskleri ve sonuçları kendi dosyasındadır.

## Fazlar

| Faz | Hafta | Mete (ort. saat) | Hamza (ort. saat) | Ana çıktı | Durum |
|---|---|---|---|---|---|
| [Faz 1: Kapsam ve Veri Araştırması](faz-1-kapsam-saha-verisi.md) | H1 | 2,5 | 2,5 | Kapsam tablosu, veri kaynağı | Tamamlandı |
| [Faz 2: Tasarım ve Mimari](faz-2-tasarim-mimari.md) | H1 | 1,5 | 1,5 | Ekran akışı, ilk prototip | Tamamlandı |
| [Faz 3: Veri Hazırlama ve Veritabanı Tasarımı](faz-3-veritabani-api.md) | H2 | 3 | 3 | 39 ilçe dosyası, şema | Tamamlandı |
| [Faz 4: Ön Yüz ve Çevrimdışı Çalışma](faz-4-on-yuz-pwa.md) | H2-H3 | 4 | 4 | Çalışan site | Tamamlandı |
| [Faz 5: Güvenlik ve Kullanıcı Testi](faz-5-guvenlik-test.md) | H3-H4 | 3 | 3 | Test sonuçları | Sürüyor |
| [Faz 6: Yayın ve Sunum](faz-6-yayin-sunum.md) | H4 | 2 | 2 | Canlı site, rapor, sunum | Sürüyor |
| **Toplam** | 4 hafta | **16** | **16** | | |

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

| Üye | Ana sorumluluk |
|---|---|
| Mete Gündoğdu | Veri kaynağı, ilçe dosyaları, veritabanı şeması, arama, harita, çevrimdışı çalışma, yayın |
| Hamza Uludağ | Kapsam, ekran tasarımı, konum denetimi, ER diyagramı, çanta, ilk yardım, aile kartı, dil ve görünüm |
| Birlikte | Kullanıcı testi, rapor, sunum |

## Gelecek hafta yapılacaklar
- [x] İki telefonda uçak modu testi (5.4)
- [x] 50 alanın e-Devlet karşılaştırması (5.1)
- [ ] İleri yaşta en az 5 kişiyle test (5.2, 5.5)
- [x] Canlı sitenin telefonda kontrolü (6.2)
- [ ] Kalan test sonuçlarının rapora işlenmesi (6.5)
- [ ] Sunum ve prova (6.3, 6.6)

## Çalışma kuralları
- Çıkış kriteri sağlanmadan faz "bitti" sayılmaz.
- Bir iş 2 saatten fazla takılırsa diğer üyeye haber verilir.
- Ölçülmeyen sonuç yazılmaz.
- Değişiklik ayrı branch'te yapılır, pull request ile `main`'e alınır.

## Sürüm 2 (bu 4 haftaya dahil değil)
Daha hızlı ilçe ve mahalle seçimi, saha bildirimi, gönüllü ve yönetici girişi, API ve veritabanı, engelli erişimi ve su filtreleri, Arapça, yeni iller.
