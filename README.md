# AFET-REHBER İstanbul

[![Kontrol](https://github.com/meteefgd/Afet-Rehber/actions/workflows/kontrol.yml/badge.svg)](https://github.com/meteefgd/Afet-Rehber/actions/workflows/kontrol.yml) [![Lisans: MIT](https://img.shields.io/badge/lisans-MIT-04724d.svg)](LICENSE)

### Afetten önce bil, afette bul.

**Afet öncesi hazırlık için internetsiz de çalışan toplanma alanı rehberi**

Hamza Uludağ, Mete Gündoğdu · Bartın Üniversitesi, Gönüllülük Çalışmaları dersi · Ocak 2027

**[Siteyi aç](https://meteefgd.github.io/Afet-Rehber/)** · [Proje raporu (PDF)](rapor/AFET-REHBER_Proje_Raporu.pdf) · [Yol haritası](roadmap/roadmap.md) · [Test sonuçları](testler/test-plani.md) · [Veritabanı tasarımı](veritabani/README.md) · [Veri karşılıkları](veritabani/alan-karsiliklari.md) · [Değişiklikler](CHANGELOG.md)

> Bu bir öğrenci projesidir; AFAD'ın, belediyenin veya başka bir kurumun resmî sitesi değildir. Acil durumda 112'yi arayın. Güncel toplanma alanınızı [e-Devlet'ten](https://www.turkiye.gov.tr/afet-ve-acil-durum-yonetimi-acil-toplanma-alani-sorgulama) kontrol edin.

## İçindekiler
1. [Özet](#özet)
2. [Problem ve amaç](#problem-ve-amaç)
3. [Özellikler](#özellikler)
4. [Benzer çözümlerden farkı](#benzer-çözümlerden-farkı)
5. [Yöntem](#yöntem)
6. [Sistem mimarisi](#sistem-mimarisi)
7. [Bulgular](#bulgular)
8. [Sınırlılıklar](#sınırlılıklar)
9. [Kullanım kılavuzu](#kullanım-kılavuzu)
10. [Geliştiriciler için kurulum](#geliştiriciler-için-kurulum)
11. [Depo yapısı](#depo-yapısı)
12. [Çalışma düzeni ve yol haritası](#çalışma-düzeni-ve-yol-haritası)
13. [Katkı ve atıf](#katkı-ve-atıf)
14. [Lisans](#lisans)
15. [Kaynakça](#kaynakça)

## Özet
AFET-REHBER, İstanbul'daki afet toplanma alanlarını, afet çantası listesini, temel ilk yardım bilgilerini, yazdırılabilir bir acil durum kartını ve enkaz düdüğünü tek sitede toplar. Site ilk açılıştan sonra internet olmadan da çalışır, üyelik istemez ve kişisel veri kaydetmez. Pilot bölge olan İstanbul'un 39 ilçesinde 5.599 alan listelenir. Koordinat denetiminde alanların %96,2'si adında geçen mahallenin içinde veya sınırına 300 metreden yakın çıkmıştır. 20 kişilik kullanıcı testinde bütün katılımcılar görevleri tamamlamış, ancak alan bulma süresi (40-80 saniye) hedeflenen 15 saniyenin üzerinde kalmıştır.

**Anahtar kelimeler:** afet hazırlığı, toplanma alanı, çevrimdışı web uygulaması, erişilebilirlik, gönüllülük

## Problem ve amaç
Toplanma alanı, afetten sonra geçici barınma hazır olana kadar halkın tehlikeli bölgeden uzaklaşıp bir araya geldiği güvenli yerdir (AFAD, t.y.). Vatandaş kendi alanını e-Devlet'ten öğrenebilir. Büyük bir afette ise internet ve telefon hatları kesilebilir; o anda yeni bilgi aramak zordur.

Projenin amacı bu bilgiyi **afetten önce** kişinin cihazına ve evine taşımaktır. Site e-Devlet'in yerine geçmez, ona yönlendirir.

Hedef kitle: İstanbul'da yaşayan aileler, ilçeye yeni taşınan öğrenciler, büyük yazıya ihtiyaç duyan kişiler, Türkçe bilmeyenler ve gönüllü kulüpleri.

## Özellikler

| Toplanma alanları | Afet çantası | İlk yardım |
|---|---|---|
| ![Kadıköy toplanma alanları](gorseller/alan.png) | ![Afet çantası listesi](gorseller/canta.png) | ![İlk yardım kartları](gorseller/ilk-yardim.png) |

| Acil durum kartı | Enkaz düdüğü | Kroki |
|---|---|---|
| ![Acil durum kartı](gorseller/kart.png) | ![Enkaz düdüğü](gorseller/duduk.png) | ![Kroki](gorseller/kroki.png) |

- **Alan arama:** Mahalle veya ilçe adını yazarak hızlı arama; ilçe, mahalle ve ada göre süzme; konuma kuş uçuşu en yakın 5 alan. Yazım hatasında öneri çıkar, Taksim ve Moda gibi semtler de bulunur.
- **İnternetsiz harita:** Harita sunucusu kullanmayan nokta haritası.
- **Kroki:** Her alan için sokak adlarını gösteren kuş bakışı harita (OpenStreetMap) ve sokaktan görünüm bağlantısı. İnternet yokken en yakın diğer alanlara göre yön ve uzaklık.
- **Enkaz düdüğü:** İnternetsiz çalışır, 3 kez çalıp 6 saniye susar, ekranı yakıp söndürür. Yanında enkaz altı ve depreme hazırlık önerileri vardır.
- **Konumu yakınına gönderme:** Konumu bulur, yazılı hazır bir SMS açar; kişiyi kullanıcı seçip gönderir. İnternet gerekmez, telefonun çekmesi yeter. Koordinat ekranda da yazar, 112 aranınca okunabilir.
- **Afet çantası:** 18 malzeme, işaretler cihazda saklanır.
- **İlk yardım ve afet anı:** Deprem, yangın, kanama, yanık, kırık ve sel için 6 kart; "Ne oldu?" düğmeleriyle doğru karta tek dokunuş.
- **Acil durum kartı:** En çok 3 toplanma alanı, tek A4 sayfa çıktı. İsteğe bağlı not sayfası ikinci sayfaya yazdırılır.
- **Erişilebilirlik:** Türkçe ve İngilizce, gece ve gündüz modu, 4 renk, %125 yazı, yüksek kontrast.

## Benzer çözümlerden farkı

| Çözüm | Ne sağlar? | AFET-REHBER'in farkı |
|---|---|---|
| e-Devlet sorgulaması | Resmî ve güncel toplanma alanı | İnternetsiz açılır; çanta, ilk yardım ve kart içerir |
| [AFAD Acil](https://apps.apple.com/app/id1579326930) | Acil çağrı, toplanma alanı, eğitim videoları | Kurulum ve üyelik istemez, evde asılacak kart basar |
| [Düdüğüm](https://www.tamindir.com/indir/dudugum/amp/) | Telefondan düdük sesi | Düdüğü alan, çanta ve ilk yardımla aynı yerde sunar |

Bu özelliklerin her biri başka çözümlerde de vardır. Projenin özgün yanı, hepsini kurulum istemeyen tek bağlantıda toplaması, 39 ilçenin listesini internetsiz kullanıma kaydetmesi ve bilgiyi kâğıda da aktarmasıdır. Site, e-Devlet'in ve acil çağrının yerine geçmez.

## Yöntem
1. **Pilot bölge seçimi.** Deprem riski, nüfusu ve bütün ilçeleri kapsayan koordinatlı bir liste bulunması nedeniyle İstanbul seçildi.
2. **Veri hazırlama.** Açık alan listesi (Çolak, 2025) ilçe başına bir JSON dosyasına ayrıldı. Bilinmeyen kapasite, su ve engelli erişimi bilgisi tahmin edilmedi, boş bırakıldı.
3. **Koordinat denetimi.** Her nokta, OpenStreetMap mahalle sınırlarıyla karşılaştırıldı. Betik: [`araclar/konum_kontrol.py`](araclar/konum_kontrol.py).
4. **Geliştirme.** Önce telefon ekranı için tasarlandı. Framework ve dış kütüphane kullanılmadı.
5. **İçerik denetimi.** İlk yardım kartları resmî kılavuz ve eğitim belgeleriyle karşılaştırıldı; deprem, yanık ve sel kartları düzeltildi.
6. **Kullanıcı testi.** 20 gönüllüye üç görev verildi: alan bulma, çantada malzeme işaretleme, karta alan ekleme.

## Sistem mimarisi

```mermaid
flowchart LR
    K[Kullanıcı] --> S[Site: HTML, CSS, JavaScript]
    S --> W[Service Worker]
    W --> O[(Cihazdaki önbellek)]
    W -->|internet varsa| G[GitHub Pages]
    G --> J[(İlçe JSON dosyaları)]
    S --> L[(Cihazda ayarlar ve çanta işaretleri)]
```

| Katman | Sürüm 1 (yayında) | Sürüm 2 (tasarım) |
|---|---|---|
| Arayüz | HTML, CSS, JavaScript, Canvas | Saha bildirimi formu ve yönetici paneli eklenecek |
| Çevrimdışı çalışma | Service Worker, Cache API | Aynı |
| Veri | İlçe başına JSON | PostgreSQL, 4 tablo |
| Sunucu | Yok (GitHub Pages) | FastAPI |

Bir ilçe ilk açıldığında verisi cihaza kaydedilir; "Bütün İstanbul'u kaydet" düğmesi 39 ilçeyi birden indirir (yöntem için bkz. MDN Web Docs, t.y.).

## Bulgular

| Ölçüt | Hedef | Sonuç | Durum |
|---|---|---|---|
| Veri kapsamı | 39 ilçe | 39 ilçe, 5.599 alan | Sağlandı |
| Konum tutarlılığı | En az %95 | %96,2 | Sağlandı |
| İlk açılış ve bir ilçe | En çok 500 KB | Yaklaşık 350 KB | Sağlandı |
| Metin kontrastı | En az 4,5:1 (W3C, 2025) | En düşük 5,7:1 | Sağlandı |
| Lighthouse erişilebilirlik | En az 90 | 100 (canlı site, mobil, 31 Aralık 2026) | Sağlandı |
| Görevleri tamamlama | - | 20 kişinin 20'si | Tamamlandı |
| Alan bulma süresi | 20 kişinin 18'i en çok 15 saniye | 40-80 saniye | **Sağlanmadı** |
| İki telefonda uçak modu | Dört bölüm açılır | iPhone ve Android'de açıldı | Sağlandı |
| e-Devlet ile uyum | 50 alanın en az 45'i | 39'u bulundu (%78) | **Sağlanmadı** |

Katılımcılar 18-28 yaşındadır ve hepsi memnun olduğunu belirtmiştir. Alan bulma süresinin hedefi aşması, ilçe ve mahalle seçiminin kısaltılması gerektiğini gösterir. Bu nedenle testten sonra mahalle adıyla hızlı arama eklenmiştir; yeni sürümün süresi henüz ölçülmemiştir. Ayrıntılar: [test planı ve sonuçları](testler/test-plani.md).

## Sınırlılıklar
- Konum SMS'i kullanıcının kendi telefonundan gider; 112'ye iletilmez. Kapalı yerde veya enkaz altında konum sapabilir ya da bulunamayabilir. Özellik Android telefonda ve iPhone'da çalışmıştır.
- Kaynak liste, verinin alındığı resmî kurumu ve lisansı belirtmez. Bu nedenle bütün alanlar "doğrulanmadı" durumundadır.
- Rastgele seçilen 50 alanın 11'i e-Devlet'te bulunamadı; listedeki bazı alanların adı veya yeri değişmiş olabilir. Kesin bilgi için e-Devlet kullanılmalıdır.
- Koordinat denetimi yalnızca konumun tutarlı olduğunu gösterir; alanın bugün resmî toplanma alanı olduğunu kanıtlamaz.
- 144 alan için karşılaştırılacak mahalle sınırı bulunamadı, 67 alan elle incelenmeyi bekliyor.
- Kullanıcı testinde ileri yaşta katılımcı yoktur ve süreler kişi bazında kaydedilmemiştir.
- Kroki internet ister; OpenStreetMap kuralları haritanın toplu indirilip saklanmasına izin vermez.
- Düdük (uçak modunda ve telefon sessizdeyken), kroki, konumla arama ve kartın PDF çıktısı bir Android telefonda çalışmıştır. Düdük, kroki ve konum SMS'i iPhone'da da çalışmıştır. Düdüğün enkaz altından ne kadar uzağa duyulacağı ölçülmemiştir; gerçek düdüğün yerini tutmaz.
- İlk yardım kartları genel bilgidir; eğitim veya tıbbi yardım yerine geçmez.

## Kullanım kılavuzu
Teknik bilgi, kurulum veya üyelik gerekmez. Telefonda ve bilgisayarda aynı adres çalışır:

**https://meteefgd.github.io/Afet-Rehber/**

### 1. Toplanma alanını bul
1. Siteyi aç. **Alanlar** bölümü kendiliğinden gelir.
2. **Mahalleni ya da ilçeni yaz** kutusuna adı yaz ve çıkan öneriye dokun. Türkçe harf kullanman gerekmez. İstersen ilçeyi listeden de seçebilirsin.
3. Ya da **Konumuma en yakın** düğmesine bas ve konum iznini ver. Sana en yakın 5 alan listelenir.
4. Yol tarifi için alanın altındaki **Haritada aç** düğmesine bas. Çevresini görmek için **Krokiyi göster**'e dokun.

### 2. Acil durum kartını hazırla
1. Bulduğun alanda **Karta ekle** düğmesine bas. En çok 3 alan ekleyebilirsin.
2. **Acil kart** bölümüne geç, bilgilerini yaz. İstersen not sayfasını da doldur.
3. **Yazdır / PDF kaydet** düğmesine bas. Kartı cüzdanına ve kapının yanına koy.

Yazdıkların kaydedilmez, sayfayı kapatınca silinir. Bu yüzden kartı kapatmadan önce yazdır.

### 3. Afet çantanı tamamla
**Çanta** bölümünde hazırladığın malzemeleri işaretle. Yüzde kaçının hazır olduğu üstte görünür, işaretlerin cihazında kalır.

### 4. İnternetsiz kullanmak için hazırla
1. İnternet varken siteyi aç ve ilçeni seç. O ilçe cihazına kaydedilir.
2. Bütün ilçeler için **Bütün İstanbul'u kaydet** düğmesine bas (yaklaşık 2,3 MB).
3. Siteyi ana ekrana ekle:
   - **Android (Chrome):** sağ üstteki üç nokta, **Ana ekrana ekle**
   - **iPhone (Safari):** paylaş düğmesi, **Ana Ekrana Ekle**
   - **Bilgisayar (Chrome, Edge):** adres çubuğundaki yükle simgesi
4. iPhone'da bu adımı atlama: Safari, uzun süre girilmeyen sitelerin kayıtlarını silebilir. Ana ekrana eklenen site bundan ayrı tutulur.
5. Denemek için uçak modunu açıp siteye yeniden gir.

### 5. Enkaz düdüğü
**Düdük** bölümünü aç, telefonun sesini sonuna kadar aç ve **Düdüğü çal**'a bas. Susunca sana seslenen var mı dinle. Şarjın bitmemesi için sürekli çalma.

Telefonun çekiyorsa aynı bölümde **Konumumu bul**'a, sonra **SMS'i aç**'a bas; kişiyi seçip gönder. Bu mesaj 112'ye gitmez, hayati tehlikede önce 112'yi ara.

### Üstteki düğmeler

| Düğme | Ne yapar? |
|---|---|
| **A+** | Yazıları büyütür |
| **Gece / Gündüz** | Karanlık veya aydınlık görünüme geçer |
| **Renk** | Site rengini ve kontrastı değiştirir |
| **EN / TR** | Dili değiştirir |
| **112 Ara** | Telefonda 112'yi aramak için arama ekranını açar |

### Sık sorulanlar
- **Konum çalışmıyor:** Tarayıcıda konum iznini aç ya da ilçeni listeden seç.
- **Alan listesi gelmiyor:** O ilçe cihazında kayıtlı değildir. İnternete bağlanıp sayfayı yenile.
- **Evim İstanbul dışında:** **Konumuma en yakın** düğmesi İstanbul'daki en yakın alanı ve uzaklığını gösterir. Kendi ilindeki alan için [e-Devlet](https://www.turkiye.gov.tr/afet-ve-acil-durum-yonetimi-acil-toplanma-alani-sorgulama) sorgusunu kullan.

## Geliştiriciler için kurulum
Bu bölüm yalnızca kodu değiştirmek isteyenler içindir. Python kurulu bir bilgisayarda:

```bash
git clone https://github.com/meteefgd/Afet-Rehber.git
cd Afet-Rehber/docs
python -m http.server 8000
```

Komut çalışırken tarayıcının adres çubuğuna `localhost:8000` yazın. Bu adres yalnızca komutu çalıştırdığınız bilgisayarda ve komut açıkken çalışır; herkese açık adres yukarıdaki sitedir. `index.html` dosyasına çift tıklamak yetmez, çünkü tarayıcı bu durumda veri dosyalarını okuyamaz.

Otomatik testleri çalıştırmak için depo ana klasöründe (ek paket gerekmez):

```bash
python -m unittest discover testler
```

Bu testler her değişiklikte GitHub üzerinde de kendiliğinden çalışır.

Koordinat denetimini yeniden çalıştırmak için:

```bash
pip install shapely
python araclar/konum_kontrol.py mahalle_sinirlari.geojson
```

## Depo yapısı

```text
Afet-Rehber/
├── docs/                Çalışan site ve ilçe verileri (GitHub Pages buradan yayımlar)
│   └── veri/istanbul/   39 ilçe dosyası, ilçe listesi ve harita noktaları
├── rapor/               Proje raporu (PDF)
├── roadmap/             Yol haritası ve 6 fazın ayrı dosyaları
├── testler/             Test planı, sonuçlar ve otomatik testler
├── veritabani/          Sürüm 2 şeması, ER diyagramı ve API belgesi
├── araclar/             Koordinat denetim betiği
└── gorseller/           README ekran görüntüleri
```

## Çalışma düzeni ve yol haritası

| Faz | Konu | Durum |
|---|---|---|
| [1](roadmap/faz-1-kapsam-saha-verisi.md) | Kapsam ve veri araştırması | Tamamlandı |
| [2](roadmap/faz-2-tasarim-mimari.md) | Tasarım ve mimari | Tamamlandı |
| [3](roadmap/faz-3-veritabani-api.md) | Veri hazırlama ve veritabanı tasarımı | Tamamlandı |
| [4](roadmap/faz-4-on-yuz-pwa.md) | Ön yüz ve çevrimdışı çalışma | Tamamlandı |
| [5](roadmap/faz-5-guvenlik-test.md) | Güvenlik ve kullanıcı testi | Sürüyor |
| [6](roadmap/faz-6-yayin-sunum.md) | Yayın ve sunum | Sürüyor |

| Branch | Ne için |
|---|---|
| `main` | Yayındaki kararlı sürüm |
| `belgeler` | README, yol haritası ve belge düzenlemeleri |
| `faz-5-testler` | Kalan test sonuçları ve testten çıkan düzeltmeler |
| `surum-2-api` | Saha bildirimi, API ve veritabanı çalışmaları |

Değişiklikler ilgili branch'te yapılır, kontrol edildikten sonra pull request ile `main`'e alınır. Hata veya öneri için [Issues](https://github.com/meteefgd/Afet-Rehber/issues) sayfasını kullanabilirsiniz; oraya kişisel bilgi yazmayın.

## Katkı ve atıf
Katkı yapmadan önce [katkı rehberini](CONTRIBUTING.md) okuyun. Projeyi kullanırsanız şöyle gösterebilirsiniz:

> Uludağ, H. ve Gündoğdu, M. (2027). *AFET-REHBER: Afet Hazırlık ve Çevrimdışı Toplanma Alanı Rehberi* [Yazılım]. Bartın Üniversitesi. https://github.com/meteefgd/Afet-Rehber

## Lisans
Kod [MIT lisansı](LICENSE) ile açıktır. `docs/veri` altındaki alan verisi bu lisansın kapsamında değildir; hakları kaynağına aittir.

## Kaynakça
- AFAD. (t.y.). *Afet ve acil durum toplanma alanı* [Broşür]. https://afad.gov.tr/kurumlar/afad.gov.tr/39521/xfiles/toplanma_alanlari.pdf
- Çolak, K. (2025). *İstanbul'da deprem sonrası toplanma alanları* [Veri seti]. GitHub. https://github.com/kadocolak/istanbul-deprem-sonrasi-toplanma-alanlari
- e-Devlet Kapısı. (t.y.). *Afet ve acil durum toplanma alanı sorgulama*. https://www.turkiye.gov.tr/afet-ve-acil-durum-yonetimi-acil-toplanma-alani-sorgulama
- İçişleri Bakanlığı. (t.y.). *Acil durum kılavuzu*. https://www.112.gov.tr/kurumlar/112.gov.tr/IcSite/aksaray/Tanitim/AcilDurumKlavuzu.pdf
- Kişisel Verilerin Korunması Kanunu, Kanun No. 6698. (2016). *T.C. Resmî Gazete*, 29677, 7 Nisan 2016.
- MDN Web Docs. (t.y.). *Progressive web apps*. Mozilla. https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps
- OpenStreetMap katkıcıları. (2026). *OpenStreetMap* [Mahalle sınırları]. https://www.openstreetmap.org
- W3C. (2025). *Web Content Accessibility Guidelines (WCAG) 2.1*. https://www.w3.org/TR/WCAG21/

İlk yardım kartlarının kaynakları [test planında](testler/test-plani.md#ilk-yardım-kaynakları) kart kart listelenmiştir.
