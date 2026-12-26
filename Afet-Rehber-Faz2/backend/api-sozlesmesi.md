# API Sözleşmesi (Sürüm 2 tasarımı)

> Bu API henüz çalışmıyor. Tablolar için bkz. [veritabani/schema.sql](../../veritabani/schema.sql).

| Metot | Yol | Kim | İş |
|---|---|---|---|
| GET | `/api/areas` | Herkes | Alan listesi (`?district_id=&is_accessible=&has_water=&q=`) |
| POST | `/api/reports` | Herkes | Saha bildirimi, `PENDING` durumuyla açılır |
| POST | `/api/login` | Gönüllü, yönetici | Giriş, jeton döner |
| GET | `/api/reports` | Yönetici | Bildirimler (`?status=PENDING`) |
| PATCH | `/api/reports/{id}` | Yönetici | `APPROVED` veya `REJECTED` |

Bilinmeyen kapasite ve erişim bilgisi `null` döner; 0 veya `false` yazılmaz. Bildirim yapandan ad istenmez.

## GET /api/areas
Yanıt `200 OK`. Biçim: [areas.example.json](../veri/areas.example.json)

## POST /api/reports
İstek:
```json
{
  "area_id": 2,
  "issue_type": "ACCESS_ISSUE",
  "description": "Kuzey girişteki rampa kapalı."
}
```
Yanıt `201 Created`:
```json
{
  "report_id": 14,
  "area_id": 2,
  "status": "PENDING",
  "created_at": "2026-12-26T13:15:00Z"
}
```

## POST /api/login
İstek: `{"email": "yonetici@example.org", "password": "..."}`

Yanıt `200 OK`: `{"token": "...", "user": {"user_id": 1, "role": "ADMIN", "district_id": 1}}`

## GET /api/reports
Başlık: `Authorization: Bearer <token>`

Yanıt `200 OK`: `{"reports": []}`

## PATCH /api/reports/{id}
Başlık: `Authorization: Bearer <token>`

İstek: `{"status": "APPROVED"}`

Yanıt `200 OK`: `{"report_id": 14, "status": "APPROVED", "reviewed_by": 1, "reviewed_at": "2026-12-26T13:40:00Z"}`

## Hata kodları

| Kod | Anlamı |
|---|---|
| 400 | Eksik veya hatalı alan |
| 401 | Giriş gerekli |
| 403 | Yetki yok |
| 404 | Kayıt bulunamadı |
| 429 | Çok fazla deneme |
