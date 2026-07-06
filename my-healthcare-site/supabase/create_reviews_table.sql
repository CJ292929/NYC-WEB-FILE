-- ============================================================
-- Reviews table — supports Google Reviews, Website Reviews, and
-- manually imported reviews (e.g. from Zocdoc/final_reviews.json).
-- Run this in the Supabase SQL editor.
-- ============================================================

CREATE TABLE IF NOT EXISTS reviews (
  id               UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  source           TEXT        NOT NULL DEFAULT 'website'
                               CHECK (source IN ('google', 'website', 'manual')),
  google_review_id TEXT        UNIQUE,
  reviewer_name    TEXT        NOT NULL DEFAULT 'Anonymous',
  reviewer_photo   TEXT,
  reviewer_profile TEXT,
  provider         TEXT,
  rating           INTEGER     NOT NULL DEFAULT 5
                               CHECK (rating BETWEEN 1 AND 5),
  review_text      TEXT        NOT NULL,
  review_date      DATE,
  relative_time    TEXT,
  verified         BOOLEAN     NOT NULL DEFAULT FALSE,
  published        BOOLEAN     NOT NULL DEFAULT TRUE,
  helpful_count    INTEGER     NOT NULL DEFAULT 0,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── Indexes ────────────────────────────────────────────────────────────────

CREATE INDEX IF NOT EXISTS idx_reviews_published
  ON reviews (published);

CREATE INDEX IF NOT EXISTS idx_reviews_source
  ON reviews (source);

CREATE INDEX IF NOT EXISTS idx_reviews_provider
  ON reviews (provider);

CREATE INDEX IF NOT EXISTS idx_reviews_rating
  ON reviews (rating);

CREATE INDEX IF NOT EXISTS idx_reviews_review_date
  ON reviews (review_date DESC NULLS LAST);

-- ─── updated_at trigger ──────────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION update_reviews_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS reviews_updated_at ON reviews;
CREATE TRIGGER reviews_updated_at
  BEFORE UPDATE ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_reviews_updated_at();

-- ─── Row Level Security ──────────────────────────────────────────────────────

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Anyone can read published reviews
CREATE POLICY "public_read_published_reviews"
  ON reviews FOR SELECT
  TO anon
  USING (published = TRUE);

-- Authenticated users can read all (including unpublished)
CREATE POLICY "auth_read_all_reviews"
  ON reviews FOR SELECT
  TO authenticated
  USING (true);

-- Service role bypasses RLS entirely; this policy handles the
-- server-side API routes that use supabaseAdmin (service_role key).
CREATE POLICY "service_role_full_access"
  ON reviews FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);
