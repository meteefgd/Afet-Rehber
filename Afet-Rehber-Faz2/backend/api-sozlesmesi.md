# AFET-REHBER API Sözleşmesi (Faz 2 - v1.0)

| Metot | Yol | Kim | İş |
| :--- | :--- | :--- | :--- |
| GET | `/api/areas` | Herkes | Toplanma alanları listesi (`?district_id=&is_accessible=&has_water=&q=`) |
| POST | `/api/reports` | Herkes | Saha bildirimi oluşturur (varsayılan `PENDING`) |
| POST | `/api/login` | Yönetici | Yönetici girişi ve Bearer token |
| GET | `/api/reports` | Yönetici | Bekleyen bildirimler (`?status=PENDING`) |
| PATCH | `/api/reports/{id}` | Yönetici | Onay (`APPROVED`) veya ret (`REJECTED`) |

## Örnek İstek / Yanıtlar

### 1. `GET /api/areas`
`veri/areas.example.json` şemasıyla aynı formatta JSON döner.

### 2. `POST /api/reports`
İstek:
```json
{
  "area_id": 2,
  "reporter_name": "Gönüllü Öğrenci",
  "report_type": "ACCESS_ISSUE",
  "description": "Kuzey giriş aydınlatma direği arızalı."
}
```
Yanıt (`201 Created`):
```json
{
  "report_id": 14,
  "area_id": 2,
  "status": "PENDING",
  "created_at": "2026-12-23T13:15:00Z",
  "reviewed_by": null
}
```

### 3. `POST /api/login`
İstek: `{"email": "admin@afetrehber.org", "password": "***"}`
Yanıt (`200 OK`): `{"token": "<bearer_token>", "user": {"user_id": 1, "full_name": "Hamza Uludağ", "role": "ADMIN", "district_id": 1}}`

### 4. `GET /api/reports`
Header: `Authorization: Bearer <token>`
Yanıt (`200 OK`): `{"reports": [...]}`

### 5. `PATCH /api/reports/{id}`
Header: `Authorization: Bearer <token>`
İstek: `{"status": "APPROVED"}` (veya `"REJECTED"`)
Yanıt (`200 OK`): `{"report_id": 14, "status": "APPROVED", "reviewed_by": 1, "reviewed_at": "2026-12-23T13:40:00Z"}`
