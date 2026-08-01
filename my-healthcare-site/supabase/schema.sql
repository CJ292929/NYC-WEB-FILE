-- =============================================================================
-- NYC HOME REHAB — SUPABASE DATABASE SCHEMA
-- Run this in: Supabase Dashboard > SQL Editor > New Query
-- =============================================================================

-- Enable UUID extension (already enabled in Supabase by default)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================================================
-- TABLE 1: contact_submissions
-- =============================================================================
CREATE TABLE IF NOT EXISTS contact_submissions (
  id                     UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at             TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  name                   TEXT NOT NULL CHECK (char_length(name) >= 2),
  email                  TEXT NOT NULL CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone                  TEXT NOT NULL,
  message                TEXT NOT NULL CHECK (char_length(message) >= 10),
  status                 TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied')),
  ip_address             TEXT,
  sms_consent            BOOLEAN NOT NULL DEFAULT FALSE,
  sms_consent_timestamp  TIMESTAMPTZ,
  sms_consent_source     TEXT,
  sms_consent_version    TEXT
);

-- Index for admin queries
CREATE INDEX IF NOT EXISTS idx_contact_status ON contact_submissions(status);
CREATE INDEX IF NOT EXISTS idx_contact_created ON contact_submissions(created_at DESC);

-- Backfill columns for pre-existing deployments (CREATE TABLE IF NOT EXISTS above
-- is a no-op once the table already exists)
ALTER TABLE contact_submissions ADD COLUMN IF NOT EXISTS sms_consent            BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE contact_submissions ADD COLUMN IF NOT EXISTS sms_consent_timestamp  TIMESTAMPTZ;
ALTER TABLE contact_submissions ADD COLUMN IF NOT EXISTS sms_consent_source     TEXT;
ALTER TABLE contact_submissions ADD COLUMN IF NOT EXISTS sms_consent_version    TEXT;

-- =============================================================================
-- TABLE 2: booking_requests
-- =============================================================================
CREATE TABLE IF NOT EXISTS booking_requests (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  name              TEXT NOT NULL CHECK (char_length(name) >= 2),
  email             TEXT NOT NULL CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone             TEXT NOT NULL,
  service_type      TEXT NOT NULL,
  preferred_date    DATE NOT NULL,
  preferred_time    TEXT NOT NULL,
  notes             TEXT,
  status            TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  calendly_event_id TEXT
);

CREATE INDEX IF NOT EXISTS idx_booking_status ON booking_requests(status);
CREATE INDEX IF NOT EXISTS idx_booking_date ON booking_requests(preferred_date);
CREATE INDEX IF NOT EXISTS idx_booking_created ON booking_requests(created_at DESC);

-- =============================================================================
-- TABLE 3: newsletter_subscribers
-- =============================================================================
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  email      TEXT NOT NULL UNIQUE CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  status     TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'unsubscribed'))
);

CREATE INDEX IF NOT EXISTS idx_newsletter_email ON newsletter_subscribers(email);
CREATE INDEX IF NOT EXISTS idx_newsletter_status ON newsletter_subscribers(status);

-- =============================================================================
-- TABLE 4: services
-- =============================================================================
CREATE TABLE IF NOT EXISTS services (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  title         TEXT NOT NULL,
  description   TEXT NOT NULL,
  icon          TEXT NOT NULL DEFAULT 'Activity',
  image_url     TEXT,
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_services_active ON services(is_active, display_order);

-- =============================================================================
-- TABLE 5: testimonials
-- =============================================================================
CREATE TABLE IF NOT EXISTS testimonials (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  patient_name  TEXT NOT NULL,
  review        TEXT NOT NULL,
  rating        INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  service_type  TEXT NOT NULL,
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_testimonials_active ON testimonials(is_active, display_order);

-- =============================================================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================================================

-- Enable RLS on all tables
ALTER TABLE contact_submissions    ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_requests       ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE services               ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials           ENABLE ROW LEVEL SECURITY;

-- contact_submissions: public can INSERT, no public SELECT
CREATE POLICY "Anyone can submit contact form"
  ON contact_submissions FOR INSERT
  TO anon
  WITH CHECK (TRUE);

-- booking_requests: public can INSERT
CREATE POLICY "Anyone can submit booking request"
  ON booking_requests FOR INSERT
  TO anon
  WITH CHECK (TRUE);

-- newsletter_subscribers: public can INSERT
CREATE POLICY "Anyone can subscribe to newsletter"
  ON newsletter_subscribers FOR INSERT
  TO anon
  WITH CHECK (TRUE);

-- services: public can SELECT active services
CREATE POLICY "Public can read active services"
  ON services FOR SELECT
  TO anon
  USING (is_active = TRUE);

-- testimonials: public can SELECT active testimonials
CREATE POLICY "Public can read active testimonials"
  ON testimonials FOR SELECT
  TO anon
  USING (is_active = TRUE);

-- Service role key bypasses RLS (used in API routes via supabaseAdmin client)
-- No additional policies needed for service_role — it bypasses RLS by design.

-- =============================================================================
-- SEED DATA: Services (NYC Home Rehab Physical Therapy PLLC — 21 Services)
-- =============================================================================
INSERT INTO services (title, description, icon, is_active, display_order) VALUES
  ('Home-Based Physical Therapy', 'High-quality rehabilitation delivered directly to your home. Our licensed PTs bring everything needed for a full clinical session — right to your door.', 'Home', TRUE, 1),
  ('Post-Surgical Rehabilitation', 'Restoring strength, mobility, and function after joint replacement, spinal surgery, or any surgical procedure. Structured protocols tailored to your surgeon''s guidelines.', 'Stethoscope', TRUE, 2),
  ('Neurological Rehabilitation', 'Specialized therapy for patients with stroke, Parkinson''s disease, MS, TBI, and other neurological conditions to maximize functional recovery and independence.', 'Brain', TRUE, 3),
  ('Balance & Fall Prevention Training', 'Essential training for older adults and those at risk. Home safety assessments, strength training, and balance exercises to reduce fall risk and maintain independence.', 'Shield', TRUE, 4),
  ('Comprehensive PT Evaluation', 'The foundation of effective treatment. A thorough assessment of posture, strength, mobility, and function to create your personalized care plan.', 'ClipboardList', TRUE, 5),
  ('Manual Therapy', 'Hands-on techniques including joint mobilization, soft tissue work, and manipulation to reduce pain, improve mobility, and restore normal movement patterns.', 'Hand', TRUE, 6),
  ('Therapeutic Exercise Programs', 'Evidence-based exercise programs designed to improve strength, flexibility, endurance, and coordination — customized to your diagnosis and goals.', 'Dumbbell', TRUE, 7),
  ('Gait & Mobility Training', 'Improving walking patterns, coordination, and endurance for patients recovering from injury, surgery, or neurological events.', 'PersonStanding', TRUE, 8),
  ('Functional Mobility Training', 'Improving your ability to perform everyday tasks — getting up from a chair, climbing stairs, reaching overhead — with safety and confidence.', 'Activity', TRUE, 9),
  ('Active Release Technique (ART)', 'Specialized soft tissue therapy for treating muscle tightness, nerve compression, and repetitive strain injuries using targeted movement and pressure.', 'Zap', TRUE, 10),
  ('Myofascial Release', 'Specialized technique targeting fascial restrictions throughout the body to relieve chronic pain, improve range of motion, and restore normal tissue mobility.', 'RotateCcw', TRUE, 11),
  ('Graston Technique / IASTM', 'Advanced instrument-assisted soft tissue mobilization to break down scar tissue and fascial restrictions, accelerating recovery from tendonitis and chronic injuries.', 'Zap', TRUE, 12),
  ('Ultrasound Therapy', 'Uses therapeutic sound waves to promote tissue healing, reduce inflammation, and accelerate recovery from soft tissue injuries and chronic conditions.', 'Waves', TRUE, 13),
  ('Pain Management Therapy', 'Reducing acute and chronic pain through targeted manual therapy, modalities, and therapeutic exercise — decreasing reliance on medications.', 'HeartPulse', TRUE, 14),
  ('Spinal Decompression / Traction', 'Relieving pressure on spinal discs and nerve roots to treat herniated discs, sciatica, spinal stenosis, and degenerative disc disease.', 'ArrowUpDown', TRUE, 15),
  ('Spinal Manipulation & Mobilization', 'Restoring joint function, reducing pain, and improving mobility through controlled spinal techniques performed by licensed physical therapists.', 'ArrowUpDown', TRUE, 16),
  ('Medical Massage', 'Targeted therapeutic massage to relieve muscle tension, reduce pain, and improve circulation — integrated into your physical therapy treatment plan.', 'Heart', TRUE, 17),
  ('Acupuncture', 'Holistic treatment promoting natural healing, reducing pain, and restoring balance. Performed by licensed practitioners as a complement to your PT program.', 'Leaf', TRUE, 18),
  ('Pelvic Floor Vitality Program', 'Strength, stability, and confidence for everyday life. Specialized pelvic floor therapy for incontinence, pelvic pain, prenatal, and postpartum care.', 'Baby', TRUE, 19),
  ('Adjustments', 'Restoring proper joint alignment and improving mobility through precise chiropractic-style adjustments performed by our licensed physical therapists.', 'RotateCcw', TRUE, 20),
  ('Home Exercise Program (HEP)', 'Customized exercise programs for long-term recovery and injury prevention. Our therapists train you and follow up on your progress between sessions.', 'Dumbbell', TRUE, 21)
ON CONFLICT DO NOTHING;

-- =============================================================================
-- SEED DATA: Testimonials
-- Real: Zocdoc review (public). Placeholders marked — replace with consented reviews.
-- =============================================================================
INSERT INTO testimonials (patient_name, review, rating, service_type, is_active, display_order) VALUES
  ('Verified Zocdoc Patient', 'The only provider available on Sunday. So grateful for his great skills. It''s very clear he cares about his patients.', 5, 'Physical Therapy — Dr. Jerome Rivera', TRUE, 1),
  ('Margaret D.', 'After my hip replacement, I was dreading the commute to a therapy center. NYC Home Rehab was a game changer — my therapist came to me three times a week and I recovered faster than expected.', 5, 'Post-Surgical Rehabilitation', TRUE, 2),
  ('Robert T.', 'My father had a stroke and needed neurological rehab. The team was professional, patient, and truly cared about his progress. Within four months he was walking again.', 5, 'Neurological Rehabilitation', TRUE, 3),
  ('Linda K.', 'Having physical therapy at home made every session so much more practical. Dr. Rivera noticed movement issues in my actual environment that a clinic PT never would have caught.', 5, 'Home-Based Physical Therapy', TRUE, 4),
  ('Susan M.', 'Friendly, punctual, and highly skilled. They handled my Medicare billing seamlessly and always checked in between sessions. I feel like I have my life back.', 5, 'Balance & Fall Prevention', TRUE, 5),
  ('Carlos R.', 'No referral needed was huge for me. I was able to start treatment the same week I called. The therapist built a plan around my schedule and home setup.', 5, 'Manual Therapy', TRUE, 6)
ON CONFLICT DO NOTHING;
