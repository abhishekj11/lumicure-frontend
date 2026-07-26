import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Check .env for VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
  },
});

export type Test = {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  price: number;
  fasting_required: boolean;
  sample_type: string;
  report_tat: string;
  popular: boolean;
  created_at: string;
};

export type AppointmentStatus =
  | 'pending'
  | 'collected'
  | 'sample-received'
  | 'report-ready'
  | 'completed'
  | 'cancelled';

export type Appointment = {
  id: string;
  reference: string;
  full_name: string;
  phone: string;
  email: string;
  address: string | null;
  collection_type: 'home' | 'lab';
  test_ids: string[];
  appointment_date: string;
  appointment_time: string;
  notes: string | null;
  status: AppointmentStatus;
  total_price: number;
  created_at: string;
};

export type ReportParameter = {
  name: string;
  value: string;
  unit: string;
  reference_range: string;
  status: 'normal' | 'low' | 'high';
};

export type Package = {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  price: number;
  original_price: number;
  tests_included: string[];
  popular: boolean;
  created_at: string;
};

export type Report = {
  id: string;
  appointment_id: string | null;
  reference: string;
  patient_name: string;
  test_name: string;
  result_summary: string;
  parameters: ReportParameter[];
  status: 'ready' | 'pending';
  report_url: string | null;
  created_at: string;
};
