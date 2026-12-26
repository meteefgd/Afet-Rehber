# Veritabanı (Sürüm 2 tasarımı)

Sürüm 1 veritabanı kullanmaz; veriler `docs/veri` altındaki JSON dosyalarındadır. Bu klasör, saha bildirimi ve yönetici paneli için hazırlanan tasarımı içerir. Henüz bir sunucuya bağlı değildir.

```mermaid
erDiagram
    districts ||--o{ assembly_areas : "içerir"
    districts |o--o{ volunteers_admins : "görev bölgesi"
    assembly_areas ||--o{ field_reports : "bildirilir"
    volunteers_admins |o--o{ field_reports : "inceler"
    districts {
        int district_id PK
        string city_name
        string county_name
        string neighborhood_name
    }
    assembly_areas {
        int area_id PK
        int district_id FK
        string area_name
        decimal latitude
        decimal longitude
        int capacity_people
        string source_name
        string verified_status
    }
    volunteers_admins {
        int user_id PK
        int district_id FK
        string email
        string role
    }
    field_reports {
        int report_id PK
        int area_id FK
        int reviewed_by FK
        string issue_type
        string status
    }
```

Bütün sütunlar ve kısıtlar: [schema.sql](schema.sql)

Bu tabloları kullanacak servis: [API sözleşmesi](api-sozlesmesi.md)
