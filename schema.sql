-- AFET-REHBER, Sürüm 2 veritabanı şeması (PostgreSQL)
-- Bilinmeyen kapasite ve erişim bilgisi NULL bırakılır; 0 veya FALSE yazılmaz.

CREATE TABLE districts (
    district_id        INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    city_name          VARCHAR(60)  NOT NULL,
    county_name        VARCHAR(80)  NOT NULL,
    neighborhood_name  VARCHAR(100) NOT NULL,
    UNIQUE (city_name, county_name, neighborhood_name)
);

CREATE TABLE assembly_areas (
    area_id           INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    district_id       INTEGER      NOT NULL REFERENCES districts (district_id) ON DELETE RESTRICT,
    area_code         VARCHAR(30)  UNIQUE,
    area_name         VARCHAR(150) NOT NULL,
    latitude          DECIMAL(9,6) NOT NULL CHECK (latitude BETWEEN -90 AND 90),
    longitude         DECIMAL(9,6) NOT NULL CHECK (longitude BETWEEN -180 AND 180),
    capacity_people   INTEGER      CHECK (capacity_people > 0),
    area_m2           INTEGER      CHECK (area_m2 > 0),
    is_accessible     BOOLEAN,
    has_water         BOOLEAN,
    is_open_area      BOOLEAN,
    has_lighting      BOOLEAN,
    has_generator     BOOLEAN,
    source_name       VARCHAR(150) NOT NULL,
    source_date       DATE         NOT NULL,
    verified_status   VARCHAR(20)  NOT NULL DEFAULT 'UNVERIFIED'
                      CHECK (verified_status IN ('VERIFIED', 'UNVERIFIED', 'NEEDS_CHECK')),
    last_verified_at  TIMESTAMP
);

CREATE TABLE volunteers_admins (
    user_id        INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    district_id    INTEGER      REFERENCES districts (district_id) ON DELETE RESTRICT,
    full_name      VARCHAR(100) NOT NULL,
    email          VARCHAR(120) NOT NULL UNIQUE,
    password_hash  VARCHAR(255) NOT NULL,
    role           VARCHAR(20)  NOT NULL CHECK (role IN ('VOLUNTEER', 'ADMIN')),
    is_active      BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE field_reports (
    report_id    INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    area_id      INTEGER      NOT NULL REFERENCES assembly_areas (area_id) ON DELETE CASCADE,
    reviewed_by  INTEGER      REFERENCES volunteers_admins (user_id) ON DELETE SET NULL,
    issue_type   VARCHAR(50)  NOT NULL,
    description  TEXT         NOT NULL,
    photo_url    VARCHAR(255),
    status       VARCHAR(20)  NOT NULL DEFAULT 'PENDING'
                 CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED')),
    created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    reviewed_at  TIMESTAMP
);

CREATE INDEX idx_areas_district ON assembly_areas (district_id);
CREATE INDEX idx_reports_status ON field_reports (status);
CREATE INDEX idx_reports_area   ON field_reports (area_id);
