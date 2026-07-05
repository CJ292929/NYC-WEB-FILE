-- MIGRATION: Create appointments table for lead tracking
-- Date: 2026-07-05
CREATE TABLE IF NOT EXISTS appointments (
  id             UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at     TIMESTAMPTZ             DEFAULT NOW(),
  first_name     TEXT,
  last_name      TEXT,
  phone          TEXT,
  email          TEXT,
  preferred_date TEXT,
  preferred_time TEXT,
  service        TEXT,
  insurance      TEXT,
  borough        TEXT,
  message        TEXT,
  page_source    TEXT,
  status         TEXT                    DEFAULT 'New Lead'
);
