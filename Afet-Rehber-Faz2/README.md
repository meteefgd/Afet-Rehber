# İlk prototip (Faz 2 arşivi)

Bu klasör, 23 Aralık 2026'da hazırlanan ilk taslağı saklar. Pilot bölge o tarihte Bartın'dı. Yayındaki site bu değildir; güncel sürüm [docs](../docs) klasöründedir.

> Buradaki alanlar, koordinatlar ve kapasiteler **örnektir**, gerçek toplanma alanı bilgisi değildir.

| Dosya | İçerik | Güncel karşılığı |
|---|---|---|
| `frontend/index.html` | Dört ekranlı ilk arayüz taslağı | [docs/index.html](../docs/index.html) |
| `index.html` | Taslağa yönlendirme sayfası | - |
| `backend/api-sozlesmesi.md` | Sürüm 2 için API sözleşmesi | Geçerli tasarım |
| `backend/schema.sql` | SQLite ile yazılmış ilk şema | [veritabani/schema.sql](../veritabani/schema.sql) |
| `veri/areas.example.json` | Örnek alan verisi | [docs/veri/istanbul](../docs/veri/istanbul) |

## Prototipten sonra ne değişti?
- Pilot bölge Bartın yerine İstanbul oldu.
- Örnek kayıtların yerini 39 ilçede 5.599 alan aldı.
- Bilinmeyen kapasite ve erişim bilgisi artık 0 veya "yok" yazılmıyor, boş bırakılıyor.
- Saha bildirimi, API ve yönetici paneli Sürüm 2'ye bırakıldı.

İlgili faz: [Faz 2: Tasarım ve Mimari](../roadmap/faz-2-tasarim-mimari.md)
