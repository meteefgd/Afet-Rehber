# Katkı rehberi

## Hata veya yanlış alan bildirme
[Issues](https://github.com/meteefgd/Afet-Rehber/issues/new/choose) sayfasından uygun formu seçin. Ad, telefon veya adres gibi kişisel bilgi yazmayın. Acil durumda buraya yazmayın, 112'yi arayın.

## Değişiklik yapma
1. `main` branch'inden yeni bir branch açın.
2. Değişikliği yapın. `docs/` içinde bir dosya değiştiyse `docs/sw.js` içindeki `SURUM` değerini artırın.
3. Testleri çalıştırın: `python -m unittest discover testler`
4. Pull request açın. Testler geçmeden ve diğer ekip üyesi bakmadan birleştirmeyin.

## Commit açıklaması
Türkçe, kısa ve ne yaptığını anlatan bir cümle yazın. Bir commit'te tek iş yapın.

| İyi | Kötü |
|---|---|
| Yanık kartında soğutma süresini düzelt | Add files via upload |
| Kadıköy listesine eksik parkı ekle | güncelleme |

## Veri ve metin kuralları
- Kaynağı olmayan alan eklenmez.
- Bilinmeyen kapasite, su veya erişim bilgisi tahmin edilmez, boş bırakılır.
- İlk yardım metni değişirse kaynağı [test planına](testler/test-plani.md) yazılır.
- Ölçülmeyen sonuç yazılmaz.
