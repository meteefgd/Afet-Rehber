# Değişiklikler

## Yayımlanmadı
- Düdük, kroki ve konum SMS'i iPhone'da denendi; rapor, test planı ve yol haritası güncellendi
- Sunum dosyaları depodan kaldırıldı

## 1.1.0 (2 Ocak 2027)
### Eklendi
- Düdük bölümünde konumu hazır SMS ile yakınına gönderme; internet gerekmez

### Düzeltildi
- Site güncellenince aynı adresteki başka sitelerin çevrimdışı kayıtları artık silinmiyor

## 1.0.0 (2 Ocak 2027)
### Eklendi
- Bağlantı paylaşılınca sloganlı büyük görsel
- Ana ekrandan açılınca sloganlı açılış ekranı; internet yokken gösterilmez
- Slogan: "Afetten önce bil, afette bul." Bağlantı paylaşılınca başlık ve açıklama görünüyor
- İlk yardımda "Ne oldu?" düğmeleri: doğru karta tek dokunuş
- Aramada yazım hatasına öneri (uskudarr → Üsküdar) ve bilinen semtler (Taksim, Moda, Sultanahmet)
- Acil karta isteğe bağlı not sayfası; doldurulursa ikinci sayfaya yazdırılır
- Kroki düğmesinde harita simgesi
- Enkaz düdüğü: internetsiz, 3 kez çalıp 6 saniye susan yardım sesi; depreme hazırlık listesi
- Her alan için kroki (OpenStreetMap) ve sokaktan görünüm bağlantısı
- Menüde bölüm simgeleri; düdük ortada, kırmızı düğme
- Mahalle veya ilçe adını yazarak hızlı arama
- iPhone ana ekran simgesi; sayfanın üstünde iPhone ve Android için ana ekrana ekleme uyarısı
- Düdük, kroki, konum, açılış ekranı ve kart çıktısının Android telefonda denenmesi
- İki telefonda uçak modu testi ve 50 alanın e-Devlet karşılaştırması
- 20 kişilik kullanıcı testi sonuçları ve ilk yardım kartlarının kaynak listesi
- Kullanım kılavuzu ve makale düzeninde README, kaynakça ve branch düzeni
- Fazlarda sonuç ve kanıt bölümleri
- Otomatik testler, atıf dosyası, katkı rehberi ve hata bildirim formları

### Düzeltildi
- Telefonda nokta haritasındaki düğme ve ölçek yazısı artık noktaların üstüne binmiyor; noktalar küçüldü
- Açılış ekranının beyaz arka planı koyu yapıldı, simge tam dolduruldu
- Renk seçenekleri belirginleştirildi; yüksek kontrast açıkken seçilen renk artık uygulanıyor
- İnternet yokken ana ekrana ekleme uyarısı gizleniyor
- Acil kart tek forma indirildi, bütün bölümlerin görünümü ortaklaştırıldı
- Dar ekranda büyük yazı açılınca üst düğmeler artık taşmıyor
- Veri dosyalarındaki kaynak notu e-Devlet kontrolünün sonucuna göre güncellendi
- Yeni sürüm inince site kendini bir kez yeniliyor; kullanıcı işlem yapıyorsa önce soruyor
- Konumla arama İstanbul dışında da çalışıyor; en yakın alan ve uzaklığı gösteriliyor
- Site güncellenince indirilen ilçeler artık silinmiyor
- Deprem kartına gaz kokusu uyarısı eklendi; yanık ve sel kartları düzeltildi
- API belgesi güncel şemayla eşitlendi ve `veritabani/` klasörüne taşındı

### Kaldırıldı
- İlk prototip klasörü (`Afet-Rehber-Faz2/`); commit geçmişinde duruyor

### Kaldı
- Düdük ve krokinin iPhone'da denenmesi; sunum provası
- İleri yaşta katılımcılarla test Sürüm 2'ye bırakıldı

## 1.0.0-beta (26 Aralık 2026)
### Eklendi
- İstanbul'un 39 ilçesi için 5.599 toplanma alanı
- İlçe, mahalle ve ad araması; konuma en yakın 5 alan; nokta haritası
- 18 maddelik afet çantası ve 6 bilgi kartı
- 3 alanlı, yazdırılabilir aile kartı
- Çevrimdışı çalışma
- İngilizce, gece modu, renk seçimi, büyük yazı ve yüksek kontrast
- Yasal bilgilendirme bölümü
- Koordinat denetim betiği ve test planı

### Değişti
- Pilot bölge Bartın yerine İstanbul oldu.
- Saha bildirimi, yönetici paneli ve API Sürüm 2'ye bırakıldı.
- Veritabanı şeması rapordaki tablolarla eşitlendi. Bilinmeyen kapasite artık boş bırakılıyor.

## Prototip (23 Aralık 2026)
- Dört ekranlı ilk taslak, API sözleşmesi ve ilk şema (`Afet-Rehber-Faz2/`)
