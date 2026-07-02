-- =============================================================================
-- NYC HOME REHAB PHYSICAL THERAPY — COMPLETE DATABASE SCHEMA
-- Run in: Supabase Dashboard > SQL Editor > New Query
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================================================
-- PROFILES (linked to auth.users)
-- =============================================================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  role TEXT DEFAULT 'client' CHECK (role IN ('client', 'admin')),
  first_name TEXT NOT NULL DEFAULT '',
  last_name TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  phone TEXT,
  date_of_birth DATE,
  gender TEXT,
  address TEXT,
  city TEXT,
  state TEXT DEFAULT 'NY',
  zip_code TEXT,
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  emergency_contact_relationship TEXT,
  avatar_url TEXT,
  is_active BOOLEAN DEFAULT TRUE
);

-- =============================================================================
-- SERVICES
-- =============================================================================
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  short_description TEXT,
  full_description TEXT,
  duration_minutes INT DEFAULT 60,
  icon TEXT DEFAULT 'Activity',
  image_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  is_insurance_covered BOOLEAN DEFAULT TRUE,
  display_order INT DEFAULT 0
);

-- =============================================================================
-- INSURANCE INFO (per patient)
-- =============================================================================
CREATE TABLE insurance_info (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  provider_name TEXT,
  policy_number TEXT,
  group_number TEXT,
  subscriber_name TEXT,
  subscriber_dob DATE,
  relationship TEXT DEFAULT 'self',
  is_verified BOOLEAN DEFAULT FALSE,
  verified_at TIMESTAMPTZ,
  copay_amount DECIMAL(10,2),
  notes TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','verified','rejected'))
);

-- =============================================================================
-- BOOKINGS
-- =============================================================================
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  client_id UUID REFERENCES profiles(id),
  service_id UUID REFERENCES services(id),
  reference TEXT UNIQUE NOT NULL DEFAULT '',
  location_type TEXT DEFAULT 'clinic' CHECK (location_type IN ('clinic','home_visit')),
  preferred_date DATE NOT NULL,
  preferred_time TEXT NOT NULL,
  session_type TEXT DEFAULT 'initial' CHECK (session_type IN ('initial','follow_up','discharge')),
  primary_complaint TEXT,
  pain_level INT CHECK (pain_level BETWEEN 1 AND 10),
  medical_conditions TEXT[],
  current_medications TEXT,
  referring_doctor TEXT,
  treatment_goals TEXT,
  client_notes TEXT,
  admin_notes TEXT,
  assigned_therapist TEXT,
  confirmed_date DATE,
  confirmed_time TEXT,
  cancellation_reason TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','confirmed','completed','cancelled','rescheduled'))
);

-- =============================================================================
-- INSURANCE PROVIDERS (lookup table)
-- =============================================================================
CREATE TABLE insurance_providers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  logo_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  display_order INT DEFAULT 0
);

-- =============================================================================
-- TESTIMONIALS
-- =============================================================================
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  client_name TEXT NOT NULL,
  review TEXT NOT NULL,
  rating INT DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  service TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  display_order INT DEFAULT 0
);

-- =============================================================================
-- CONTACT SUBMISSIONS
-- =============================================================================
CREATE TABLE contact_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new','read','replied'))
);

-- =============================================================================
-- INDEXES
-- =============================================================================
CREATE INDEX idx_bookings_client ON bookings(client_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_date ON bookings(preferred_date);
CREATE INDEX idx_bookings_created ON bookings(created_at DESC);
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_insurance_profile ON insurance_info(profile_id);

-- =============================================================================
-- ROW LEVEL SECURITY
-- =============================================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE insurance_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE insurance_providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Helper function to check admin role (SECURITY DEFINER bypasses RLS to prevent infinite recursion)
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  )
$$ LANGUAGE sql SECURITY DEFINER;

-- PROFILES
CREATE POLICY "own_profile_select" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "own_profile_update" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "admin_profiles_all" ON profiles FOR ALL USING (is_admin());

-- BOOKINGS
CREATE POLICY "own_bookings_select" ON bookings FOR SELECT USING (client_id = auth.uid());
CREATE POLICY "own_bookings_insert" ON bookings FOR INSERT WITH CHECK (client_id = auth.uid());
CREATE POLICY "own_bookings_update" ON bookings FOR UPDATE USING (client_id = auth.uid());
CREATE POLICY "admin_bookings_all" ON bookings FOR ALL USING (is_admin());

-- INSURANCE
CREATE POLICY "own_insurance_select" ON insurance_info FOR SELECT USING (profile_id = auth.uid());
CREATE POLICY "own_insurance_insert" ON insurance_info FOR INSERT WITH CHECK (profile_id = auth.uid());
CREATE POLICY "own_insurance_update" ON insurance_info FOR UPDATE USING (profile_id = auth.uid());
CREATE POLICY "admin_insurance_all" ON insurance_info FOR ALL USING (is_admin());

-- PUBLIC READ
CREATE POLICY "services_public" ON services FOR SELECT USING (is_active = TRUE);
CREATE POLICY "testimonials_public" ON testimonials FOR SELECT USING (is_active = TRUE);
CREATE POLICY "insurance_providers_public" ON insurance_providers FOR SELECT USING (is_active = TRUE);
CREATE POLICY "contact_insert" ON contact_submissions FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "admin_contact_select" ON contact_submissions FOR SELECT USING (is_admin());

-- =============================================================================
-- TRIGGER: Auto-create profile on signup
-- =============================================================================
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, first_name, last_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'first_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'last_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'role', 'client')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- TRIGGER: Auto-generate booking reference
CREATE OR REPLACE FUNCTION generate_booking_reference()
RETURNS TRIGGER AS $$
BEGIN
  NEW.reference = 'NYR-' || TO_CHAR(NOW(), 'YYYY') || '-' ||
    UPPER(SUBSTRING(MD5(RANDOM()::TEXT), 1, 6));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_booking_reference
  BEFORE INSERT ON bookings
  FOR EACH ROW
  WHEN (NEW.reference = '' OR NEW.reference IS NULL)
  EXECUTE FUNCTION generate_booking_reference();

-- TRIGGER: Update updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER bookings_updated_at BEFORE UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- SEED DATA
-- =============================================================================

-- Services
INSERT INTO services (name, slug, short_description, duration_minutes, icon, is_insurance_covered, display_order) VALUES
  ('Physical Therapy', 'physical-therapy', 'Post-surgical rehab, orthopedic and neurological rehabilitation care', 60, 'Activity', TRUE, 1),
  ('Occupational Therapy', 'occupational-therapy', 'Daily living skills and functional independence training', 60, 'Hand', TRUE, 2),
  ('Speech Therapy', 'speech-therapy', 'Speech, language and swallowing disorder treatment', 45, 'MessageCircle', TRUE, 3),
  ('Home Health Aide', 'home-health-aide', 'Personal care and daily living assistance at home', 120, 'Heart', TRUE, 4),
  ('Skilled Nursing', 'skilled-nursing', 'Medical care, wound care and health monitoring', 60, 'Stethoscope', TRUE, 5)
ON CONFLICT (slug) DO NOTHING;

-- Insurance Providers
INSERT INTO insurance_providers (name, display_order) VALUES
  ('Medicare', 1), ('Medicaid', 2), ('United Healthcare', 3),
  ('Aetna', 4), ('Cigna', 5), ('Blue Cross Blue Shield', 6),
  ('Humana', 7), ('Emblem Health', 8), ('Fidelis Care', 9),
  ('VNS Health', 10), ('MetroPlus Health', 11), ('Healthfirst', 12), ('Anthem', 13)
ON CONFLICT DO NOTHING;

-- Testimonials
INSERT INTO testimonials (client_name, review, rating, service, display_order) VALUES
  ('Verified Zocdoc Patient', 'The only provider available on Sunday. So grateful for his great skills. It''s very clear he cares about his patients.', 5, 'Physical Therapy', 1),
  ('Maria S.', 'The physical therapy team was exceptional. They came to my home and helped me recover faster than expected after my hip surgery.', 5, 'Physical Therapy', 2),
  ('Robert J.', 'Amazing service. They helped me regain independence in my daily activities after my stroke. Highly recommend.', 5, 'Occupational Therapy', 3),
  ('Linda M.', 'The speech therapist was patient and professional. My swallowing has improved significantly. I''m so grateful.', 5, 'Speech Therapy', 4),
  ('James K.', 'Booking was easy and the team arrived on time. Professional and caring staff throughout my entire recovery.', 5, 'Home Health Aide', 5)
ON CONFLICT DO NOTHING;
