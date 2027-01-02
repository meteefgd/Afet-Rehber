# Veri dosyası ile veritabanı karşılıkları

Sürüm 1 verileri `docs/veri/istanbul/` altındaki JSON dosyalarından okur. Sürüm 2'de bu dosyalar [schema.sql](schema.sql) içindeki tablolara aktarılacaktır. Bazı alanların adı iki yerde farklıdır.

## districts tablosu

| JSON alanı | Sütun | Not |
|---|---|---|
| `district.district_id` | `district_id` | Sütun değeri kendisi ürettiği için aktarımda yeni numara verilir |
| `district.city_name` | `city_name` | Aynı |
| `district.county_name` | `county_name` | Aynı |
| `district.neighborhood_name` | `neighborhood_name` | Aynı |

## assembly_areas tablosu

| JSON alanı | Sütun | Not |
|---|---|---|
| `area_id` | `area_id` | Aktarımda yeni numara verilir |
| - | `area_code` | Kaynak listede yok, boş kalır |
| **`name`** | **`area_name`** | Adı farklı |
| `latitude`, `longitude` | `latitude`, `longitude` | Aynı |
| **`capacity`** | **`capacity_people`** | Adı farklı; bilinmiyor, boş |
| `area_m2` | `area_m2` | Bilinmiyor, boş |
| `is_accessible`, `has_water`, `is_open_area`, `has_lighting`, `has_generator` | Aynı adlar | Bilinmiyor, boş |
| **`source.name`** | **`source_name`** | Dosyanın başında bir kez yazar, her satıra kopyalanır |
| **`source.data_date`** | **`source_date`** | Dosyanın başında bir kez yazar, her satıra kopyalanır |
| `verified_status` | `verified_status` | Hepsi `UNVERIFIED` |
| `last_verified_at` | `last_verified_at` | Boş |
| `address` | - | Tabloda karşılığı yok; bütün kayıtlarda boş |

Bilinmeyen değerler aktarımda da boş (`NULL`) kalır; 0 veya "yok" yazılmaz.

`volunteers_admins` ve `field_reports` tablolarının JSON karşılığı yoktur. Bu bilgiler Sürüm 2'de toplanacaktır.
