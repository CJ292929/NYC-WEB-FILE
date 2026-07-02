-- =============================================================================
-- MIGRATION: Remove address field from bookings table
-- Date: 2026-07-02
-- Reason: Patient address is no longer collected during booking.
-- =============================================================================
-- Run this in: Supabase Dashboard > SQL Editor > New Query
-- Safe to run multiple times (uses IF EXISTS).
-- Does NOT delete any booking records — only removes the address column.
-- =============================================================================

ALTER TABLE bookings
  DROP COLUMN IF EXISTS address;
