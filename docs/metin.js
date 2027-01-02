'use strict';
// Sitedeki bütün yazılar. {0}, {1}: sayı ve adların geleceği yerler.
const METIN = {
  tr: {
    buyuk: 'Büyük yazı modu', kontrast: 'Yüksek kontrast', renk: 'Renk', gece: 'Gece', gunduz: 'Gündüz', geceyegec: 'Gece moduna geç', gunduzegec: 'Gündüz moduna geç', gorbas: 'Site rengi', gornot: 'Renk zevkine göre. Yazıları seçmekte zorlanıyorsan yüksek kontrastı aç.', kapat: 'Tamam',
    lacivert: 'Lacivert', mavi: 'Mavi', yesil: 'Yeşil', gri: 'Gri', ara112: '112 Ara', bolumler: 'Bölümler',
    alanlar: 'Alanlar', canta: 'Çanta', ilkyardim: 'İlk yardım', kart: 'Acil kart',
    cevrimici: 'Çevrimiçi', cevrimdisi: 'İnternet yok, kayıtlı veri',
    haritaad: 'Toplanma alanlarının nokta haritası', tumist: 'Tüm İstanbul', olcek: '{0} km · her nokta bir toplanma alanı',
    bul: 'Toplanma alanını bul', bulalt: 'İlçeni seç, haritaya dokun ya da konumunu kullan.',
    ilcebas: '{0} toplanma alanları', ilcealt: '{0} mahallede {1} alan. Kapasite, su ve engelli erişimi bilgisi henüz yok.',
    duduk: 'Düdük', dudukbas: 'Enkaz düdüğü', dudukalt: 'Enkaz altında kalırsan yerini duyurur. İnternet ve şebeke gerekmez, gücün bağırarak tükenmez.', dudukcal: 'Düdüğü çal', dudukac: 'Önce telefonun sesini sonuna kadar aç. 3 kez çalar, 6 saniye susar; susunca sana seslenen var mı dinle. Kulağına yakın tutma.', dudukcaliyor: 'Düdük çalıyor', dudukdur: 'Durdur', dudukhata: 'Ses açılamadı. Telefonun sesini aç ve yeniden dene.',
    yerbas: 'Konumumu yakınıma gönder', yerac: 'İnternet gerekmez, telefonun çekmesi yeter. SMS hazır açılır; kişiyi sen seçip gönderirsin.', yerbul: 'Konumumu bul', yerara: 'Konum aranıyor… Yarım dakika sürebilir.', yeryok: 'Konum bulunamadı ya da izin verilmedi. SMS\'i yine açabilir, adresini kendin yazabilirsin.', yerhata: 'Yaklaşık {0} metre sapabilir · saat {1}. 112\'yi ararsan bu sayıları oku.', yersms: 'SMS\'i aç', yernot: 'Hayati tehlikede önce 112\'yi ara; bu SMS 112\'ye gitmez. Kapalı yerde veya enkaz altında konum sapabilir.', yermetin: 'Acil durum, beni bulun! Yerim: {0} (hata {1} m, saat {2}) https://maps.google.com/?q={0}', yermetinsiz: 'Acil durum, beni bulun! Adresim: ',
    enkazbas: 'Enkaz altındaysan', enkaz1: 'Telefon çekiyorsa 112\'yi ara, nerede olduğunu söyle.', enkaz2: 'Ağzını ve burnunu bezle kapat, tozdan korun.', enkaz3: 'Rastgele bağırma; gücünü ve nefesini sakla.', enkaz4: 'Dışarısı sessizleşince ekipler dinliyor olabilir. Düdüğü o zaman çal ya da boruya, duvara vur.', enkaz5: 'Düdüğü sürekli çalma, şarjın biter. Ateş yakma.',
    hazirbas: 'Depremden önce hazırlan', hazir1: 'AFAD\'ın acil çağrı uygulamasını kur, bilgilerini şimdiden gir.', hazir2: 'İnternetsiz mesaj için Bluetooth\'la çalışan bir uygulama kur, örneğin Bitchat. Mesaj telefondan telefona geçer; bu yüzden ailende ve komşularında da kurulu olmalı.', hazir3: 'Şehir dışından ortak bir irtibat kişisi seçin. Depremden sonra arama yerine SMS atın.', hazir4: 'Yatağının yanında gerçek bir düdük ve dolu bir powerbank bulundur. Gerçek düdük şarj istemez.', hazir5: 'Bu siteyi ana ekranına ekle ve ilçeni kaydet. Düdük de internetsiz açılır.',
    kroki: 'Krokiyi göster', krokigizle: 'Krokiyi gizle', krokiad: '{0} çevresinin kuş bakışı haritası', krokiyok: 'İnternet yok, sokak haritası açılamadı. Aşağıda en yakın diğer alanlara göre yeri var.', krokikatki: 'katkıcıları', sokak: 'Sokaktan gör', kuzey: 'K', yonler: 'kuzeyinde,kuzeydoğusunda,doğusunda,güneydoğusunda,güneyinde,güneybatısında,batısında,kuzeybatısında', krokitarif: '{0}, bu alanın {1} {2}.',
    slogan: 'Afetten önce bil,', slogan2: 'afette bul.', hizlibenzer: 'Bunu mu demek istedin?', yardimsec: 'Ne oldu?', hizli: 'Mahalleni ya da ilçeni yaz', hizliornek: 'Örnek: Caferağa, Fatih, Yeşilköy', hizlisay: '{0} öneri var.', hizlicok: 'Aynı adda başka mahalleler de var. İlçeyi de yaz, örneğin: cumhuriyet sarıyer', hizliyok: 'Bu adda mahalle ya da ilçe yok. Yazımı kontrol et veya aşağıdan ilçeni seç.', oneriilce: 'İlçenin tamamı, {0} alan', onerimah: '{0}, {1} alan', onerisemt: '{0} ilçesi, {1} alan',
    ilce: 'İlçe', mahalle: 'Mahalle', adara: 'Ada göre ara', araornek: 'Park, okul, meydan',
    ilcesec: 'İlçe seçin', tummah: 'Tüm mahalleler', yakin: 'Konumuma en yakın',
    listeleniyor: '{0} alan listeleniyor.', bulunamadi: 'Bu aramaya uyan alan yok. Aramayı ya da mahalleyi değiştir.',
    enyakin: 'Sana en yakın {0} alan', kus: 'Kuş uçuşu {0}', koordinat: 'Koordinat', haritadaac: 'Haritada aç',
    kartaekle: 'Karta ekle', eklendi: '{0}. sıraya eklendi', zaten: 'Zaten {0}. sırada',
    degbas: 'Kartta 3 alan dolu. Hangisinin yerine geçsin?', degyeni: 'Yeni alan:', vazgec: 'Vazgeç',
    kayitsiz: '{0} bu cihazda kayıtlı değil. İnternete bağlanınca tekrar dene.',
    konumyok: 'Bu tarayıcı konum vermiyor. İlçeni listeden seç.', konumal: 'Konum alınıyor…',
    konumdis: 'İstanbul dışındasın. Listedeki en yakın alan {0} uzakta. Bulunduğun ildeki toplanma alanı için:',
    konumgizli: 'Konumun yalnızca bu cihazda kullanıldı.',
    konumveri: 'Yakındaki ilçenin verisi kayıtlı değil. İnternete bağlanınca tekrar dene.',
    konumhata: 'Konum alınamadı. İzin vermediysen ilçeni listeden seç.',
    cevbas: 'İnternetsiz kullan', cevmetin: 'Açtığın ilçeler telefonuna kaydedilir. Bütün İstanbul\'u önceden indirebilirsin (yaklaşık 2,3 MB). iPhone kullanıyorsan siteyi ana ekrana ekle; yoksa Safari, uzun süre girmediğin sitenin kayıtlarını silebilir.',
    kurios: 'Siteyi ana ekranına ekle: Paylaş menüsünden "Ana Ekrana Ekle"yi seç, sonra siteyi o simgeden açıp ilçeni kaydet. Eklemezsen Safari, uzun süre girmediğin sitenin kayıtlarını silebilir.',
    kurandroid: 'Siteyi ana ekranına ekle, uygulama gibi tek dokunuşla açılsın: tarayıcı menüsünden "Ana ekrana ekle"yi seç.', kurekle: 'Ekle', kurkapat: 'Kapat',
    yenivar: 'Sitenin yeni sürümü hazır. Acil kartı doldurduysan yenilemeden önce yazdır; yenileyince silinir.', yenile: 'Yenile',
    indir: 'Bütün İstanbul\'u kaydet', inilce: '{0} / {1} ilçe kaydedildi', intamam: 'Bütün İstanbul kaydedildi. Artık internetsiz de açılır.',
    inkapali: 'Çevrimdışı kayıt burada açık değil. Siteyi kendi adresinden aç, bir kez yenile ve tekrar dene.',
    inhata: 'İndirme yarıda kaldı. Bağlantını kontrol edip tekrar dene.',
    cantabas: 'Afet çantası', cantaalt: 'İşaretlerin yalnızca bu cihazda saklanır.', hazir: '{0} / {1} malzeme hazır (%{2})',
    sifirla: 'Listeyi sıfırla', emin: 'Emin misin? Tekrar bas',
    yardimbas: 'İlk yardım ve afet anı', yardimalt: 'Hayati tehlike varsa önce <b>112</b>\'yi ara. Bu kartlar temel bilgi içindir, ilk yardım eğitiminin yerini tutmaz.',
    notbas: 'Not sayfası', notalt: 'İsteğe bağlı. Evde saklaman gereken bilgiler için.', nevrak: 'Önemli evraklar nerede?', nbakim: 'Bakıma ihtiyacı olan kişi veya hayvan', nhaber: 'Haber verilecek kişi ve telefonu', nnot: 'Kısa not', notuyari: 'Bu sayfayı evde sakla, kapıya asma.', notvasiyet: 'Bu sayfa vasiyet yerine geçmez.',
    kkisi: 'Kişi bilgileri', kalanbas: 'Toplanma alanları', basnot: 'Tek sayfalık kart hazırlanır. Not yazdıysan ikinci sayfa eklenir.', kartbas: 'Acil durum kartı', kartalt: 'Yazdıkların kaydedilmez ve hiçbir yere gönderilmez. Sayfayı kapatınca silinir.',
    kad: 'Ad soyad', kkan: 'Kan grubu', kilac: 'Hastalık / düzenli ilaç', kirtibat: 'Şehir dışı irtibat kişisi ve telefonu',
    kalan1: '1. toplanma alanı', kalan2: '2. toplanma alanı', kalan3: '3. toplanma alanı', kalanornek: 'Alanlar bölümünden ekle ya da yaz',
    secin: 'Seçin', yazdir: 'Yazdır / PDF kaydet', onizleme: 'Kart önizlemesi',
    kartnot: 'Acil çağrı: <b>112</b> · Doğal gaz acil: <b>187</b><br>Hatları meşgul etmemek için arama yerine SMS kullanın.',
    dosya: 'Site dosyaya çift tıklayınca veri yükleyemez. VS Code "Live Server" ile ya da yayındaki adresinden aç.',
    yuklenemedi: 'Alan listesi yüklenemedi. Bağlantını kontrol edip sayfayı yenile.',
    yasalbas: 'Yasal ve resmî bilgilendirme',
    yasalozet: '<b>Bu site bir öğrenci projesidir; AFAD\'ın, belediyenin veya başka bir kamu kurumunun resmî sitesi değildir.</b> Acil durumda 112\'yi arayın.',
    kunye: 'Gönüllülük Çalışmaları dersi · Hamza Uludağ, Mete Gündoğdu'
  },
  en: {
    buyuk: 'Large text mode', kontrast: 'High contrast', renk: 'Colour', gece: 'Night', gunduz: 'Day', geceyegec: 'Switch to night mode', gunduzegec: 'Switch to day mode', gorbas: 'Site colour', gornot: 'Choose the colour you like. If text is hard to see, turn on high contrast.', kapat: 'Done',
    lacivert: 'Navy', mavi: 'Blue', yesil: 'Green', gri: 'Grey', ara112: 'Call 112', bolumler: 'Sections',
    alanlar: 'Areas', canta: 'Kit', ilkyardim: 'First aid', kart: 'Card',
    cevrimici: 'Online', cevrimdisi: 'Offline, saved data',
    haritaad: 'Dot map of assembly areas', tumist: 'All Istanbul', olcek: '{0} km · each dot is an assembly area',
    bul: 'Find your assembly area', bulalt: 'Choose your district, tap the map or use your location.',
    ilcebas: 'Assembly areas in {0}', ilcealt: '{1} areas in {0} neighbourhoods. Capacity, water and wheelchair access are not known yet.',
    duduk: 'Whistle', dudukbas: 'Rubble whistle', dudukalt: 'Tells rescuers where you are if you are trapped. No internet or signal needed, and you save your strength.', dudukcal: 'Sound the whistle', dudukac: 'Turn your phone volume all the way up first. It sounds 3 times, then stays silent for 6 seconds so you can listen for a reply. Do not hold it near your ear.', dudukcaliyor: 'Whistle is sounding', dudukdur: 'Stop', dudukhata: 'Sound could not start. Turn up the volume and try again.',
    yerbas: 'Send my location to someone', yerac: 'No internet needed, only mobile signal. The text opens ready to send; you choose the person.', yerbul: 'Find my location', yerara: 'Finding your location… It can take half a minute.', yeryok: 'Location not found or not allowed. You can still open the text and type your address.', yerhata: 'May be off by about {0} metres · time {1}. If you call 112, read these numbers out.', yersms: 'Open the text', yernot: 'If life is in danger call 112 first; this text does not go to 112. Indoors or under rubble the location may be off.', yermetin: 'Emergency, please find me! Location: {0} (within {1} m, {2}) https://maps.google.com/?q={0}', yermetinsiz: 'Emergency, please find me! My address: ',
    enkazbas: 'If you are trapped', enkaz1: 'If your phone has signal, call 112 and say where you are.', enkaz2: 'Cover your mouth and nose with cloth against dust.', enkaz3: 'Do not shout at random; save your strength and breath.', enkaz4: 'When it goes quiet outside, rescuers may be listening. Sound the whistle then, or tap on a pipe or wall.', enkaz5: 'Do not run the whistle non-stop, it drains the battery. Do not light a flame.',
    hazirbas: 'Prepare before an earthquake', hazir1: 'Install AFAD\'s emergency call app and enter your details now.', hazir2: 'Install an app that sends messages over Bluetooth without internet, such as Bitchat. Messages pass from phone to phone, so your family and neighbours need it too.', hazir3: 'Choose one contact person outside the city. After an earthquake, send texts instead of calling.', hazir4: 'Keep a real whistle and a charged power bank by your bed. A real whistle needs no battery.', hazir5: 'Add this site to your home screen and save your district. The whistle also works offline.',
    kroki: 'Show map sketch', krokigizle: 'Hide map sketch', krokiad: 'Bird\'s-eye map around {0}', krokiyok: 'No internet, the street map could not open. Below is its position relative to the nearest other areas.', krokikatki: 'contributors', sokak: 'Street view', kuzey: 'N', yonler: 'north,north-east,east,south-east,south,south-west,west,north-west', krokitarif: '{0} is {1} to the {2} of this area.',
    slogan: 'Know it before.', slogan2: 'Find it when it matters.', hizlibenzer: 'Did you mean?', yardimsec: 'What happened?', hizli: 'Type your neighbourhood or district', hizliornek: 'Example: Caferağa, Fatih, Yeşilköy', hizlisay: '{0} suggestions.', hizlicok: 'There are more matches. Add the district, for example: cumhuriyet sarıyer', hizliyok: 'No neighbourhood or district with this name. Check the spelling or choose your district below.', oneriilce: 'Whole district, {0} areas', onerimah: '{0}, {1} areas', onerisemt: '{0} district, {1} areas',
    ilce: 'District', mahalle: 'Neighbourhood', adara: 'Search by name', araornek: 'park, okul (school), meydan (square)',
    ilcesec: 'Choose a district', tummah: 'All neighbourhoods', yakin: 'Nearest to me',
    listeleniyor: 'Showing {0} areas.', bulunamadi: 'No area matches. Change the search or the neighbourhood.',
    enyakin: 'The {0} areas nearest to you', kus: '{0} in a straight line', koordinat: 'Coordinates', haritadaac: 'Open in Maps',
    kartaekle: 'Add to card', eklendi: 'Added as no. {0}', zaten: 'Already no. {0}',
    degbas: 'Your card already has 3 areas. Which one should be replaced?', degyeni: 'New area:', vazgec: 'Cancel',
    kayitsiz: '{0} is not saved on this device. Try again when you are online.',
    konumyok: 'This browser does not share location. Choose your district from the list.', konumal: 'Getting your location…',
    konumdis: 'You are outside Istanbul. The nearest listed area is {0} away. For an assembly area in your own province, see:',
    konumgizli: 'Your location was used only on this device.',
    konumveri: 'The nearby district is not saved. Try again when you are online.',
    konumhata: 'Could not get your location. If you did not allow it, choose your district from the list.',
    cevbas: 'Use it offline', cevmetin: 'Districts you open are saved on your phone. You can download all of Istanbul in advance (about 2.3 MB). On an iPhone, add the site to your Home Screen; otherwise Safari may delete saved data if you do not visit for a while.',
    kurios: 'Add this site to your Home Screen: choose "Add to Home Screen" in the Share menu, then open the site from that icon and save your district. Otherwise Safari may delete saved data if you do not visit for a while.',
    kurandroid: 'Add this site to your home screen to open it with one tap, like an app: choose "Add to Home screen" in the browser menu.', kurekle: 'Add', kurkapat: 'Close',
    yenivar: 'A new version of the site is ready. If you filled in the emergency card, print it first; reloading clears it.', yenile: 'Reload',
    indir: 'Save all of Istanbul', inilce: '{0} / {1} districts saved', intamam: 'All of Istanbul is saved. It now opens without internet.',
    inkapali: 'Offline saving is not available here. Open the site at its own address, reload once and try again.',
    inhata: 'The download stopped. Check your connection and try again.',
    cantabas: 'Emergency kit', cantaalt: 'Your ticks are stored only on this device.', hazir: '{0} / {1} items ready ({2}%)',
    sifirla: 'Reset the list', emin: 'Are you sure? Press again',
    yardimbas: 'First aid and what to do', yardimalt: 'If life is in danger, call <b>112</b> first. These cards are basic information and do not replace first aid training.',
    notbas: 'Notes page', notalt: 'Optional. For details you should keep at home.', nevrak: 'Where are your important papers?', nbakim: 'Person or animal who needs care', nhaber: 'Person to inform and phone', nnot: 'Short note', notuyari: 'Keep this page at home. Do not put it on the door.', notvasiyet: 'This page does not replace a will.',
    kkisi: 'Personal details', kalanbas: 'Assembly areas', basnot: 'Makes a one-page card. Your notes go on a second page.', kartbas: 'Emergency card', kartalt: 'What you type is not saved or sent anywhere. It is erased when you close the page.',
    kad: 'Full name', kkan: 'Blood type', kilac: 'Illness / regular medicine', kirtibat: 'Out-of-town contact and phone',
    kalan1: 'Assembly area 1', kalan2: 'Assembly area 2', kalan3: 'Assembly area 3', kalanornek: 'Add from Areas or type here',
    secin: 'Choose', yazdir: 'Print / save as PDF', onizleme: 'Card preview',
    kartnot: 'Emergency: <b>112</b> · Gas emergency: <b>187</b><br>Send texts instead of calling, to keep the lines free.',
    dosya: 'The site cannot load its data when opened by double-click. Use VS Code "Live Server" or the published address.',
    yuklenemedi: 'The list of areas could not be loaded. Check your connection and reload the page.',
    yasalbas: 'Legal and official information',
    yasalozet: '<b>This is a student project. It is not an official site of AFAD, the municipality or any public body.</b> In an emergency, call 112.',
    kunye: 'Volunteering Studies course · Hamza Uludağ, Mete Gündoğdu'
  }
};

// Mahalle adı olmayan ama çok bilinen semtler: aramada ilçesine götürür.
const SEMT = { Taksim: 'Beyoğlu', Karaköy: 'Beyoğlu', Galata: 'Beyoğlu', Tophane: 'Beyoğlu', Kabataş: 'Beyoğlu', Nişantaşı: 'Şişli', Osmanbey: 'Şişli', Pangaltı: 'Şişli', Kurtuluş: 'Şişli', Dolmabahçe: 'Beşiktaş', Eminönü: 'Fatih', Sultanahmet: 'Fatih', Laleli: 'Fatih', Çapa: 'Fatih', Kumkapı: 'Fatih', Samatya: 'Fatih', Edirnekapı: 'Fatih', Fener: 'Fatih', Moda: 'Kadıköy', Kalamış: 'Kadıköy', Haydarpaşa: 'Kadıköy', Harem: 'Üsküdar', Florya: 'Bakırköy', Merter: 'Güngören', Sefaköy: 'Küçükçekmece', İstinye: 'Sarıyer' };

// Türkçe adlar kayıt anahtarıdır; değiştirirseniz kullanıcıların işaretleri kaybolur.
const CANTA = {
  'Su ve gıda': ['İçme suyu (kişi başı en az 4 litre)', 'Bozulmayan, yüksek kalorili gıda', 'Konserve açacağı ve çakı', 'Bebek ve evcil hayvan ihtiyaçları'],
  'Sağlık': ['İlk yardım çantası', 'Düzenli kullanılan ilaçlar ve reçeteleri', 'Maske ve eldiven', 'Islak mendil, sabun, tuvalet kâğıdı', 'Hijyenik ped'],
  'Işık ve haberleşme': ['El feneri', 'Yedek pil', 'Düdük', 'Pilli radyo', 'Powerbank ve şarj kablosu'],
  'Evrak ve giyim': ['Kimlik, tapu, sigorta fotokopileri (su geçirmez dosyada)', 'Nakit para', 'Yedek kıyafet, yağmurluk ve battaniye', 'Yazdırılmış aile acil durum kartı']
};
const CANTA_EN = {
  'Su ve gıda': 'Water and food', 'Sağlık': 'Health', 'Işık ve haberleşme': 'Light and communication', 'Evrak ve giyim': 'Papers and clothing',
  'İçme suyu (kişi başı en az 4 litre)': 'Drinking water (at least 4 litres per person)',
  'Bozulmayan, yüksek kalorili gıda': 'High-calorie food that keeps', 'Konserve açacağı ve çakı': 'Can opener and pocket knife',
  'Bebek ve evcil hayvan ihtiyaçları': 'Baby and pet supplies', 'İlk yardım çantası': 'First aid kit',
  'Düzenli kullanılan ilaçlar ve reçeteleri': 'Regular medicines and prescriptions', 'Maske ve eldiven': 'Masks and gloves',
  'Islak mendil, sabun, tuvalet kâğıdı': 'Wet wipes, soap, toilet paper', 'Hijyenik ped': 'Sanitary pads',
  'El feneri': 'Torch', 'Yedek pil': 'Spare batteries', 'Düdük': 'Whistle', 'Pilli radyo': 'Battery radio',
  'Powerbank ve şarj kablosu': 'Power bank and charging cable',
  'Kimlik, tapu, sigorta fotokopileri (su geçirmez dosyada)': 'Copies of ID, deeds and insurance (in a waterproof folder)',
  'Nakit para': 'Cash', 'Yedek kıyafet, yağmurluk ve battaniye': 'Spare clothes, raincoat and blanket',
  'Yazdırılmış aile acil durum kartı': 'Printed emergency card'
};

// 26 Aralık 2026'da resmî kaynaklarla karşılaştırıldı; ayrıntı testler/test-plani.md içinde.
const YARDIM_KISA = { tr: ['Deprem', 'Yangın', 'Kanama', 'Yanık', 'Kırık', 'Sel'], en: ['Earthquake', 'Fire', 'Bleeding', 'Burn', 'Broken bone', 'Flood'] };
const YARDIM = {
  tr: [
    ['Deprem anında: çök, kapan, tutun', ['Sağlam bir eşyanın yanına çök.', 'Başını ve enseni kollarınla koru.', 'Sarsıntı bitene kadar eşyaya tutun.', 'Sarsıntı bitince gazı ve suyu kapat. Gaz kokusu yoksa elektriği de kapat.', 'Gaz kokusu varsa elektrik düğmelerine ve şaltere dokunma, ateş yakma, hemen dışarı çık.', 'Toplanma alanına git.'], 'Sarsıntı sırasında merdivene, asansöre ve balkona koşma.'],
    ['Yangın', ['Hemen dışarı çık, herkesi uyar.', '112\'yi ara, açık adres ver.', 'Duman varsa yere yakın ilerle.', 'Kapı sıcaksa açma, başka çıkış ara.'], 'Asansör kullanma, eşya için geri dönme.'],
    ['Ciddi kanama', ['112\'yi ara ya da birine arat.', 'Temiz bezle yaranın üzerine doğrudan ve güçlü bastır.', 'Bez ıslanırsa kaldırma, üstüne yenisini koy.', 'Yardım gelene kadar basıyı bırakma.'], 'Yaraya saplanmış cismi çıkarma.'],
    ['Yanık', ['Yanan yeri en az 20 dakika serin, akan suyun altında tut.', 'Yüzük, saat gibi takıları şişmeden çıkar.', 'Temiz ve kuru bir bezle gevşekçe ört.', 'Yanık büyükse suyun altında tutma: soğuk suyla ıslatılmış temiz bezle ört, kişiyi sıcak tut, 112\'yi ara.', 'Yanık yüzde ya da eldeyse de 112\'yi ara.'], 'Buz, yoğurt, diş macunu sürme; kabarcıkları patlatma.'],
    ['Kırık şüphesi', ['Yaralıyı hareket ettirme.', 'Kırık yeri bulunduğu durumda sabit tut.', 'Üşümemesi için üstünü ört.', '112\'yi ara.'], 'Kemiği yerine oturtmaya çalışma.'],
    ['Sel ve su baskını', ['Hemen yüksek bir yere çık.', 'Bodrum ve dere yatağından uzaklaş.', 'Elektrik kaynaklarından uzak dur. Islaksan ya da su içindeysen şaltere dokunma.', 'Yetkililerin duyurularını takip et.'], 'Akan suya yürüyerek ya da araçla girme.']
  ],
  en: [
    ['Earthquake: drop, cover, hold on', ['Drop down next to a sturdy piece of furniture.', 'Protect your head and neck with your arms.', 'Hold on to the furniture until the shaking stops.', 'When it stops, turn off gas and water. If you do not smell gas, turn off electricity too.', 'If you smell gas, do not touch switches or the breaker, do not light a flame, and get out at once.', 'Go to your assembly area.'], 'Do not run to stairs, lifts or balconies during the shaking.'],
    ['Fire', ['Get out at once and warn everyone.', 'Call 112 and give a clear address.', 'If there is smoke, stay close to the floor.', 'If a door is hot, do not open it. Look for another way out.'], 'Do not use the lift or go back for belongings.'],
    ['Severe bleeding', ['Call 112 or have someone call.', 'Press firmly and directly on the wound with a clean cloth.', 'If the cloth soaks through, leave it and add another on top.', 'Keep pressing until help arrives.'], 'Do not pull out an object stuck in the wound.'],
    ['Burns', ['Hold the burn under cool running water for at least 20 minutes.', 'Take off rings and watches before swelling starts.', 'Cover loosely with a clean, dry cloth.', 'If the burn is large, do not hold it under water: cover it with a clean cloth soaked in cold water, keep the person warm and call 112.', 'Call 112 for burns on the face or hands too.'], 'Do not apply ice, yoghurt or toothpaste, or pop blisters.'],
    ['Possible broken bone', ['Do not move the injured person.', 'Keep the injured part still, as you found it.', 'Cover them to keep them warm.', 'Call 112.'], 'Do not try to push the bone back into place.'],
    ['Flood', ['Move to high ground at once.', 'Stay away from basements and stream beds.', 'Stay away from electricity. Do not touch the breaker if you are wet or standing in water.', 'Follow official announcements.'], 'Do not walk or drive into moving water.']
  ]
};

const EDEVLET = 'https://www.turkiye.gov.tr/afet-ve-acil-durum-yonetimi-acil-toplanma-alani-sorgulama';
const bag = (u, m) => `<a href="${u}" target="_blank" rel="noopener">${m}</a>`;
const VERI_DEPO = 'https://github.com/kadocolak/istanbul-deprem-sonrasi-toplanma-alanlari';
const PROJE_DEPO = 'https://github.com/meteefgd/Afet-Rehber';
const YASAL = {
  tr: [
    ['Resmî kaynaklar', `<p>Güncel ve resmî bilgi için şu kaynakları esas alın:</p><ul><li>${bag(EDEVLET, 'e-Devlet: Toplanma Alanı Sorgulama')}</li><li>${bag('https://www.afad.gov.tr', 'AFAD')}</li><li>${bag('https://www.saglik.gov.tr', 'T.C. Sağlık Bakanlığı')}</li></ul>`],
    ['Sorumluluk sınırı', '<p>Alan listesi Aralık 2023 tarihlidir ve sahada doğrulanmamıştır. Alanlar değişmiş, kapanmış veya eksik olabilir. Bir alana gitmeden önce e-Devlet\'ten kontrol edin; afet anında yetkililerin yönlendirmesine uyun.</p>'],
    ['Kişisel veriler (KVKK aydınlatma metni)', `<p>6698 sayılı Kişisel Verilerin Korunması Kanunu'nun 10. maddesi kapsamında bilgilendirme. Sorumlular: Hamza Uludağ ve Mete Gündoğdu.</p><ul><li><b>Üyelik ve form yok:</b> Site sizden ad, telefon veya kimlik numarası toplamaz.</li><li><b>Acil kart:</b> Yazdıklarınız yalnızca açık sayfada durur; kaydedilmez, gönderilmez.</li><li><b>Konum:</b> Yalnızca izin verirseniz, cihazınızda mesafe hesaplamak için kullanılır; siteye gönderilmez. Konumunuzu SMS ile paylaşmayı seçerseniz mesajı kendi telefonunuz, seçtiğiniz kişiye gönderir.</li><li><b>Kroki:</b> Krokiyi açtığınızda harita OpenStreetMap sunucusundan gelir; bu sunucu IP adresinizi ve baktığınız bölgeyi görebilir.</li><li><b>Barındırma:</b> Siteyi barındıran hizmet, güvenlik için IP adresi gibi bağlantı kayıtları tutabilir.</li></ul><p>Kanunun 11. maddesindeki haklarınız için ${bag(PROJE_DEPO, 'projenin GitHub sayfasından')} ulaşabilirsiniz. Orası herkese açıktır, kişisel bilgi yazmayın.</p>`],
    ['Çerezler ve cihazda saklananlar', '<p>Reklam veya izleme çerezi yoktur. Son seçtiğiniz ilçe, çanta işaretleri, dil ve görünüm ayarı ile çevrimdışı dosyalar cihazınızda saklanır. Tarayıcınızın site verilerini temizleyerek silebilirsiniz.</p>'],
    ['İlk yardım uyarısı', '<p>İlk yardım kartları genel bilgilendirmedir; tıbbi tanı, tedavi veya ilk yardım eğitimi yerine geçmez. Hayati tehlikede 112\'yi arayın.</p>'],
    ['Veri kaynağı, lisans ve dış bağlantılar', `<p>Alan verisi: ${bag(VERI_DEPO, 'açık GitHub listesi')}. Listede asıl resmî kaynak ve lisans belirtilmemiştir.</p><p>"Haritada aç" düğmesi seçtiğiniz alanın koordinatıyla Google Haritalar'ı açar; orada Google'ın koşulları geçerlidir.</p>`]
  ],
  en: [
    ['Official sources', `<p>For current, official information rely on:</p><ul><li>${bag(EDEVLET, 'e-Devlet: assembly area search (Turkish)')}</li><li>${bag('https://www.afad.gov.tr', 'AFAD, the disaster authority')}</li><li>${bag('https://www.saglik.gov.tr', 'Ministry of Health')}</li></ul>`],
    ['Limits of liability', '<p>The list of areas dates from December 2023 and has not been checked on site. Areas may have changed, closed or be missing. Check e-Devlet before relying on an area, and follow the authorities during a disaster.</p>'],
    ['Personal data (KVKK notice)', `<p>Notice under Article 10 of Turkey's Personal Data Protection Law no. 6698. Responsible: Hamza Uludağ and Mete Gündoğdu.</p><ul><li><b>No accounts or forms:</b> the site does not collect your name, phone or ID number.</li><li><b>Emergency card:</b> what you type stays on the open page. It is not saved or sent.</li><li><b>Location:</b> used only if you allow it, on your device, to work out distances. It is not sent to the site. If you choose to share it by text, your own phone sends the message to the person you pick.</li><li><b>Map sketch:</b> when you open a sketch, the map comes from the OpenStreetMap server, which can see your IP address and the area you view.</li><li><b>Hosting:</b> the hosting service may keep connection logs such as IP addresses for security.</li></ul><p>For your rights under Article 11, contact us through ${bag(PROJE_DEPO, 'the project\'s GitHub page')}. It is public, so do not post personal details.</p>`],
    ['Cookies and data on your device', '<p>There are no advertising or tracking cookies. Your last district, kit ticks, language, display settings and offline files are stored on your device. Clear this site\'s data in your browser to delete them.</p>'],
    ['First aid notice', '<p>The first aid cards are general information. They do not replace medical diagnosis, treatment or first aid training. If life is in danger, call 112.</p>'],
    ['Data source, licence and external links', `<p>Area data: ${bag(VERI_DEPO, 'an open GitHub list')}, which names no original official source and no licence.</p><p>"Open in Maps" opens Google Maps with the coordinates of the area you chose. Google's terms apply there.</p>`]
  ]
};
