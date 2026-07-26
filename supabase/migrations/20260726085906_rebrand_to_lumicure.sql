/*
# Rebrand reference prefix to LUMI-

1. Purpose
   Rebrand the lab to "Lumicure Laboratory". The auto-generated booking
   reference prefix changes from "LAB-" to "LUMI-" to match the new brand.

2. Changes
   - Recreate generate_appointment_reference() to emit "LUMI-XXXXXX" codes.
   - Update the existing demo appointment + report from "LAB-DEMO01" to
     "LUMI-DEMO01" so the demo lookup on the website still works.

3. Security
   - No policy or RLS changes.
*/

CREATE OR REPLACE FUNCTION generate_appointment_reference()
RETURNS trigger AS $$
DECLARE
  chars text := 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  ref text;
  i int;
BEGIN
  LOOP
    ref := 'LUMI-';
    FOR i IN 1..6 LOOP
      ref := ref || substr(chars, 1 + floor(random() * length(chars))::int, 1);
    END LOOP;
    EXIT WHEN NOT EXISTS (SELECT 1 FROM appointments WHERE reference = ref);
  END LOOP;
  NEW.reference := ref;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Rename the demo appointment reference (safe: updates the unique column).
UPDATE appointments SET reference = 'LUMI-DEMO01' WHERE reference = 'LAB-DEMO01';

-- Rename the matching report reference so lookup stays in sync.
UPDATE reports SET reference = 'LUMI-DEMO01' WHERE reference = 'LAB-DEMO01';
