-- =============================================================================
-- MIGRATION: Add other_insurance column to bookings table
-- Date: 2026-07-06
-- Reason: Store the custom insurance name when "Others (Please Specify)" is selected.
-- Safe to run multiple times (ADD COLUMN IF NOT EXISTS).
-- Does NOT affect any existing booking records.
-- =============================================================================

ALTER TABLE bookings
  ADD COLUMN IF NOT EXISTS other_insurance TEXT;
