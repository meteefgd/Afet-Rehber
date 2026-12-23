-- AFET-REHBER | Faz 2 Veritabani Semasi (Surum 1.0)
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS districts (
    district_id        INTEGER PRIMARY KEY AUTOINCREMENT,
    city_name          TEXT    NOT NULL,
    county_name        TEXT    NOT NULL,
    neighborhood_name  TEXT    NOT NULL,
    latitude           REAL    NOT NULL,
    longitude          REAL    NOT NULL
);

CREATE TABLE IF NOT EXISTS volunteers_admins (
    user_id        INTEGER PRIMARY KEY AUTOINCREMENT,
    district_id    INTEGER NOT NULL,
    full_name      TEXT    NOT NULL,
    email          TEXT    NOT NULL UNIQUE,
    password_hash  TEXT    NOT NULL,
    role           TEXT    NOT NULL CHECK (role IN ('VOLUNTEER', 'ADMIN')),
    is_active      INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
    created_at     TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (district_id) REFERENCES districts(district_id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS assembly_areas (
    area_id          INTEGER PRIMARY KEY AUTOINCREMENT,
    district_id      INTEGER NOT NULL,
    name             TEXT    NOT NULL,
    address          TEXT    NOT NULL,
    latitude         REAL    NOT NULL,
    longitude        REAL    NOT NULL,
    capacity         INTEGER NOT NULL CHECK (capacity >= 0),
    area_m2          REAL    NOT NULL CHECK (area_m2 >= 0),
    has_water        INTEGER NOT NULL DEFAULT 0 CHECK (has_water IN (0, 1)),
    is_accessible    INTEGER NOT NULL DEFAULT 0 CHECK (is_accessible IN (0, 1)),
    is_open_area     INTEGER NOT NULL DEFAULT 1 CHECK (is_open_area IN (0, 1)),
    has_lighting     INTEGER NOT NULL DEFAULT 0 CHECK (has_lighting IN (0, 1)),
    has_generator    INTEGER NOT NULL DEFAULT 0 CHECK (has_generator IN (0, 1)),
    verified_status  TEXT    NOT NULL DEFAULT 'UNVERIFIED' CHECK (verified_status IN ('VERIFIED', 'UNVERIFIED', 'NEEDS_CHECK')),
    last_verified_at TEXT    NULL,
    FOREIGN KEY (district_id) REFERENCES districts(district_id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS field_reports (
    report_id      INTEGER PRIMARY KEY AUTOINCREMENT,
    area_id        INTEGER NOT NULL,
    reporter_name  TEXT    NULL,
    report_type    TEXT    NOT NULL CHECK (report_type IN ('STATUS_UPDATE', 'MISSING_INFO', 'ACCESS_ISSUE', 'OTHER')),
    description    TEXT    NOT NULL,
    status         TEXT    NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED')),
    created_at     TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    reviewed_by    INTEGER NULL,
    reviewed_at    TEXT    NULL,
    -- photo_url   TEXT    NULL, -- Surum 2
    FOREIGN KEY (area_id)     REFERENCES assembly_areas(area_id)    ON DELETE CASCADE,
    FOREIGN KEY (reviewed_by) REFERENCES volunteers_admins(user_id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_areas_district ON assembly_areas(district_id);
CREATE INDEX IF NOT EXISTS idx_reports_status ON field_reports(status);
CREATE INDEX IF NOT EXISTS idx_reports_area   ON field_reports(area_id);
CREATE INDEX IF NOT EXISTS idx_users_district ON volunteers_admins(district_id);
