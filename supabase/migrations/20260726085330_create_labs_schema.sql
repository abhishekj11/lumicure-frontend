/*
# Blood Collection Lab — schema (single-tenant, no auth)

1. Purpose
   A blood collection and diagnostic lab website where visitors can:
   - browse available tests/packages,
   - book a home-collection or in-lab appointment online,
   - look up and download their lab reports by booking reference + phone/email.

   The app has no sign-in screen, so all policies use `TO anon, authenticated`
   and the data is intentionally shared/public (the booking reference acts as
   the access key for a report).

2. New Tables
   - `tests` — catalog of tests and packages offered by the lab.
   - `appointments` — a booked collection appointment.
   - `reports` — generated lab reports linked to an appointment.

3. Security
   - RLS enabled on all three tables.
   - Because there is no sign-in screen, policies allow `anon, authenticated`
     full CRUD. The booking reference is the access key for a report.

4. Important Notes
   - No `user_id` columns or auth.users references — single-tenant, no auth.
   - A trigger generates the appointment reference server-side so it is always
     present and unique even if the client omits it.
*/

-- Tests catalog
CREATE TABLE IF NOT EXISTS tests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  category text NOT NULL,
  description text NOT NULL DEFAULT '',
  price numeric(10,2) NOT NULL DEFAULT 0,
  fasting_required boolean NOT NULL DEFAULT false,
  sample_type text NOT NULL DEFAULT 'Blood',
  report_tat text NOT NULL DEFAULT '24 hours',
  popular boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE tests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_tests" ON tests;
CREATE POLICY "anon_select_tests" ON tests FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_tests" ON tests;
CREATE POLICY "anon_insert_tests" ON tests FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_tests" ON tests;
CREATE POLICY "anon_update_tests" ON tests FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_tests" ON tests;
CREATE POLICY "anon_delete_tests" ON tests FOR DELETE
  TO anon, authenticated USING (true);

-- Appointments
CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text UNIQUE NOT NULL,
  full_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  address text,
  collection_type text NOT NULL DEFAULT 'home' CHECK (collection_type IN ('home','lab')),
  test_ids uuid[] NOT NULL DEFAULT '{}',
  appointment_date date NOT NULL,
  appointment_time text NOT NULL,
  notes text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','collected','sample-received','report-ready','completed','cancelled')),
  total_price numeric(10,2) NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_appointments" ON appointments;
CREATE POLICY "anon_select_appointments" ON appointments FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_appointments" ON appointments;
CREATE POLICY "anon_insert_appointments" ON appointments FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_appointments" ON appointments;
CREATE POLICY "anon_update_appointments" ON appointments FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_appointments" ON appointments;
CREATE POLICY "anon_delete_appointments" ON appointments FOR DELETE
  TO anon, authenticated USING (true);

-- Reports
CREATE TABLE IF NOT EXISTS reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  appointment_id uuid REFERENCES appointments(id) ON DELETE CASCADE,
  reference text UNIQUE NOT NULL,
  patient_name text NOT NULL,
  test_name text NOT NULL,
  result_summary text NOT NULL DEFAULT '',
  parameters jsonb NOT NULL DEFAULT '[]'::jsonb,
  status text NOT NULL DEFAULT 'ready' CHECK (status IN ('ready','pending')),
  report_url text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_reports" ON reports;
CREATE POLICY "anon_select_reports" ON reports FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_reports" ON reports;
CREATE POLICY "anon_insert_reports" ON reports FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_reports" ON reports;
CREATE POLICY "anon_update_reports" ON reports FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_reports" ON reports;
CREATE POLICY "anon_delete_reports" ON reports FOR DELETE
  TO anon, authenticated USING (true);

-- Auto-generate a human-readable reference like "LAB-AB12CD" on insert.
CREATE OR REPLACE FUNCTION generate_appointment_reference()
RETURNS trigger AS $$
DECLARE
  chars text := 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  ref text;
  i int;
BEGIN
  LOOP
    ref := 'LAB-';
    FOR i IN 1..6 LOOP
      ref := ref || substr(chars, 1 + floor(random() * length(chars))::int, 1);
    END LOOP;
    EXIT WHEN NOT EXISTS (SELECT 1 FROM appointments WHERE reference = ref);
  END LOOP;
  NEW.reference := ref;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_appointment_reference ON appointments;
CREATE TRIGGER set_appointment_reference
  BEFORE INSERT ON appointments
  FOR EACH ROW
  WHEN (NEW.reference IS NULL)
  EXECUTE FUNCTION generate_appointment_reference();

CREATE INDEX IF NOT EXISTS idx_reports_reference ON reports (reference);
CREATE INDEX IF NOT EXISTS idx_appointments_reference ON appointments (reference);
