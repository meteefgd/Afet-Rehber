# AFET-REHBER İstanbul

İnternetsiz de çalışan toplanma alanı ve afet hazırlık rehberi. Gönüllülük Çalışmaları dersi projesi.

**Canlı site:** https://meteefgd.github.io/Afet-Rehber/

**Ekip:** Hamza Uludağ, Mete Gündoğdu

| Alanlar | Afet çantası |
|---|---|
| ![Kadıköy toplanma alanları](gorseller/alan.png) | ![Afet çantası listesi](gorseller/canta.png) |

> Bu bir öğrenci projesidir; AFAD'ın veya belediyenin resmî sitesi değildir. Acil durumda 112'yi arayın. Güncel toplanma alanınızı [e-Devlet'ten](https://www.turkiye.gov.tr/afet-ve-acil-durum-yonetimi-acil-toplanma-alani-sorgulama) kontrol edin.

## Özellikler
- 39 ilçede 5.599 alan: ilçe, mahalle ve ada göre arama
- Konuma en yakın 5 alan ve internetsiz nokta haritası
- 18 maddelik afet çantası, 6 ilk yardım ve afet anı kartı
- 3 toplanma alanlı, tek sayfa yazdırılabilir aile kartı
- Türkçe ve İngilizce, gece ve gündüz modu, büyük yazı, yüksek kontrast
- Üyelik ve izleme yok; karta yazılanlar kaydedilmez

## Durum

| Faz | Hafta | Durum |
|---|---|---|
| 1. Kapsam ve veri araştırması | H1 | Tamamlandı |
| 2. Tasarım ve mimari | H1 | Tamamlandı |
| 3. Veri hazırlama ve veritabanı tasarımı | H2 | Tamamlandı |
| 4. Ön yüz ve çevrimdışı çalışma | H2-H3 | Tamamlandı |
| 5. Güvenlik ve kullanıcı testi | H3-H4 | Sırada |
| 6. Yayın ve sunum | H4 | Sırada |

Ayrıntılar: [yol haritası](roadmap/roadmap.md) · [değişiklikler](CHANGELOG.md)

## Çalıştırma
Kurulum gerekmez. Depoyu indirin ve `docs` klasöründe bir yerel sunucu açın:

```bash
cd docs
python -m http.server 8000
```

Tarayıcıda http://localhost:8000 adresini açın. VS Code kullanıyorsanız "Live Server" eklentisi de olur. `index.html` dosyasına çift tıklamak yetmez, tarayıcı veri dosyalarını okuyamaz.

## Klasörler

| Klasör | İçerik |
|---|---|
| `docs/` | Çalışan site (Sürüm 1) ve ilçe verileri |
| `veritabani/` | Sürüm 2 için şema ve ER diyagramı |
| `araclar/` | Koordinat denetim betiği |
| `testler/` | Test planı ve kayıt formları |
| `roadmap/` | Fazlar ve görevler |
| `Afet-Rehber-Faz2/` | İlk prototip, geçmiş için saklanıyor |

## Teknolojiler
HTML, CSS, JavaScript, Service Worker, Canvas. Framework ve dış kütüphane yok. Sürüm 2 için FastAPI ve PostgreSQL planlandı.

## Veri
Alan listesi: [kadocolak/istanbul-deprem-sonrasi-toplanma-alanlari](https://github.com/kadocolak/istanbul-deprem-sonrasi-toplanma-alanlari) (Aralık 2023). Kaynak depo asıl resmî kaynağı ve lisansı belirtmiyor. Bu nedenle:
- Bütün alanlar "doğrulanmadı" durumundadır.
- Kapasite, su ve engelli erişimi bilinmediği için boştur.
- Koordinatların %96,2'si yazdığı mahallenin içinde veya sınırına 300 metreden yakındır.

## Lisans
Kod [MIT](LICENSE) lisanslıdır. `docs/veri` altındaki alan verisi bu lisansın kapsamında değildir.
