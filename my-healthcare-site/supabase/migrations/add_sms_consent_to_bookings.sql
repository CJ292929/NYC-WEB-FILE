-- =============================================================================
-- MIGRATION: Add SMS consent columns to bookings table
-- Date: 2026-08-01
-- Reason: Booking form now collects optional SMS consent, mirroring the
-- contact_submissions table (see supabase/schema.sql).
-- Safe to run multiple times (ADD COLUMN IF NOT EXISTS).
-- Does NOT affect any existing booking records.
-- =============================================================================

ALTER TABLE bookings
  ADD COLUMN IF NOT EXISTS sms_consent            BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS sms_consent_timestamp  TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS sms_consent_source     TEXT,
  ADD COLUMN IF NOT EXISTS sms_consent_version    TEXT;
