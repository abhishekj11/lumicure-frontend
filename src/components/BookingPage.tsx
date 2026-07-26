import { useEffect, useMemo, useState } from 'react';
import {
  CalendarCheck, Check, ChevronLeft, ChevronRight, Clock, Droplet,
  Home as HomeIcon, MapPin, Phone, Mail, User, FlaskConical, Loader2, X, Info,
} from 'lucide-react';
import { supabase, type Test, type Appointment } from '@/lib/supabase';
import { formatINR, minBookingDate } from '@/lib/format';

type Props = {
  tests: Test[];
  initialTestId?: string | null;
  onClearInitial: () => void;
};

type Step = 1 | 2 | 3 | 4;

const TIME_SLOTS = [
  '06:00', '06:30', '07:00', '07:30', '08:00', '08:30',
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
];

export default function BookingPage({ tests, initialTestId, onClearInitial }: Props) {
  const [step, setStep] = useState<Step>(1);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [collectionType, setCollectionType] = useState<'home' | 'lab'>('home');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<Appointment | null>(null);

  useEffect(() => {
    if (initialTestId) {
      setSelectedIds(new Set([initialTestId]));
      setStep(2);
      onClearInitial();
    }
  }, [initialTestId, onClearInitial]);

  const selectedTests = useMemo(
    () => tests.filter((t) => selectedIds.has(t.id)),
    [tests, selectedIds]
  );

  const total = useMemo(
    () => selectedTests.reduce((sum, t) => sum + Number(t.price), 0),
    [selectedTests]
  );

  const toggleTest = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const canContinueStep1 = selectedIds.size > 0;
  const canContinueStep2 =
    fullName.trim().length > 1 &&
    /^\+?[0-9]{10,13}$/.test(phone.replace(/[\s-]/g, '')) &&
    /.+@.+\..+/.test(email) &&
    (collectionType === 'lab' || address.trim().length > 5);
  const canContinueStep3 = !!date && !!time;

  const submit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const payload = {
        full_name: fullName.trim(),
        phone: phone.trim(),
        email: email.trim().toLowerCase(),
        address: collectionType === 'home' ? address.trim() : null,
        collection_type: collectionType,
        test_ids: Array.from(selectedIds),
        appointment_date: date,
        appointment_time: time,
        notes: notes.trim() || null,
        total_price: total,
        status: 'pending',
      };
      const { data, error: insertError } = await supabase
        .from('appointments')
        .insert(payload)
        .select()
        .single();

      if (insertError || !data) {
        throw new Error(insertError?.message ?? 'Failed to book appointment');
      }
      setConfirmation(data as Appointment);
      setStep(4);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setStep(1);
    setSelectedIds(new Set());
    setCollectionType('home');
    setFullName('');
    setPhone('');
    setEmail('');
    setAddress('');
    setNotes('');
    setDate('');
    setTime('');
    setError(null);
    setConfirmation(null);
  };

  if (confirmation) {
    return <ConfirmationView appointment={confirmation} tests={tests} onReset={reset} />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Book an Appointment</h1>
        <p className="mt-2 text-slate-600">Free home collection or visit our lab — your choice.</p>
      </div>

      <Stepper step={step} />

      <div className="mt-8 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8">
        {error && (
          <div className="mb-6 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2">
            <Info className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {step === 1 && (
          <Step1
            tests={tests}
            selectedIds={selectedIds}
            onToggle={toggleTest}
            total={total}
          />
        )}

        {step === 2 && (
          <Step2
            collectionType={collectionType}
            setCollectionType={setCollectionType}
            fullName={fullName}
            setFullName={setFullName}
            phone={phone}
            setPhone={setPhone}
            email={email}
            setEmail={setEmail}
            address={address}
            setAddress={setAddress}
            notes={notes}
            setNotes={setNotes}
          />
        )}

        {step === 3 && (
          <Step3
            date={date}
            setDate={setDate}
            time={time}
            setTime={setTime}
          />
        )}

        {/* Nav buttons */}
        <div className="mt-8 flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              onClick={() => setStep((s) => (s - 1) as Step)}
              disabled={submitting}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
          ) : (
            <span />
          )}

          {step < 3 ? (
            <button
              onClick={() => setStep((s) => (s + 1) as Step)}
              disabled={
                (step === 1 && !canContinueStep1) ||
                (step === 2 && !canContinueStep2)
              }
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-fuchsia-600 hover:bg-fuchsia-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors"
            >
              Continue <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={submit}
              disabled={!canContinueStep3 || submitting}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-fuchsia-600 hover:bg-fuchsia-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors"
            >
              {submitting ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Booking...</>
              ) : (
                <><CalendarCheck className="w-4 h-4" /> Confirm Booking</>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Stepper({ step }: { step: Step }) {
  const steps = ['Select Tests', 'Your Details', 'Schedule', 'Confirmed'];
  return (
    <div className="flex items-center justify-center">
      <div className="flex items-center w-full max-w-2xl">
        {steps.map((label, i) => {
          const n = (i + 1) as Step;
          const done = step > n;
          const active = step === n;
          return (
            <div key={label} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <span
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                    done
                      ? 'bg-fuchsia-600 text-white'
                      : active
                      ? 'bg-fuchsia-600 text-white ring-4 ring-fuchsia-100'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {done ? <Check className="w-4 h-4" /> : n}
                </span>
                <span className={`text-xs font-medium ${active || done ? 'text-fuchsia-700' : 'text-slate-400'} hidden sm:block`}>
                  {label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 -mt-5 ${done ? 'bg-fuchsia-600' : 'bg-slate-200'}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Step1({
  tests, selectedIds, onToggle, total,
}: {
  tests: Test[];
  selectedIds: Set<string>;
  onToggle: (id: string) => void;
  total: number;
}) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-900 mb-1">Select your tests</h2>
      <p className="text-sm text-slate-500 mb-5">Choose one or more tests you'd like to book.</p>

      <div className="grid sm:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
        {tests.map((t) => {
          const checked = selectedIds.has(t.id);
          return (
            <button
              key={t.id}
              onClick={() => onToggle(t.id)}
              className={`text-left p-4 rounded-xl border transition-all flex gap-3 ${
                checked
                  ? 'border-fuchsia-500 bg-fuchsia-50/50 ring-1 ring-fuchsia-200'
                  : 'border-slate-200 hover:border-fuchsia-300 bg-white'
              }`}
            >
              <span
                className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                  checked ? 'bg-fuchsia-600 text-white' : 'bg-slate-100 text-transparent'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium text-slate-900 text-sm leading-snug">{t.name}</p>
                  <span className="font-semibold text-slate-900 text-sm whitespace-nowrap">{formatINR(t.price)}</span>
                </div>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{t.description}</p>
                <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {t.report_tat}</span>
                  <span>{t.fasting_required ? 'Fasting' : 'No fasting'}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between px-4 py-3 rounded-xl bg-slate-50">
        <span className="text-sm text-slate-600">
          {selectedIds.size} test{selectedIds.size === 1 ? '' : 's'} selected
        </span>
        <span className="text-lg font-bold text-slate-900">Total: {formatINR(total)}</span>
      </div>
    </div>
  );
}

function Step2(props: {
  collectionType: 'home' | 'lab';
  setCollectionType: (v: 'home' | 'lab') => void;
  fullName: string; setFullName: (v: string) => void;
  phone: string; setPhone: (v: string) => void;
  email: string; setEmail: (v: string) => void;
  address: string; setAddress: (v: string) => void;
  notes: string; setNotes: (v: string) => void;
}) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-900 mb-1">Your details</h2>
      <p className="text-sm text-slate-500 mb-5">We'll use these to confirm your booking and send your report.</p>

      <div className="grid sm:grid-cols-2 gap-3 mb-5">
        <button
          onClick={() => props.setCollectionType('home')}
          className={`p-4 rounded-xl border text-left transition-all ${
            props.collectionType === 'home'
              ? 'border-fuchsia-500 bg-fuchsia-50/50 ring-1 ring-fuchsia-200'
              : 'border-slate-200 hover:border-fuchsia-300'
          }`}
        >
          <HomeIcon className="w-5 h-5 text-fuchsia-600 mb-2" />
          <p className="font-semibold text-slate-900 text-sm">Home Collection</p>
          <p className="text-xs text-slate-500 mt-0.5">Phlebotomist visits you · Free</p>
        </button>
        <button
          onClick={() => props.setCollectionType('lab')}
          className={`p-4 rounded-xl border text-left transition-all ${
            props.collectionType === 'lab'
              ? 'border-fuchsia-500 bg-fuchsia-50/50 ring-1 ring-fuchsia-200'
              : 'border-slate-200 hover:border-fuchsia-300'
          }`}
        >
          <MapPin className="w-5 h-5 text-fuchsia-600 mb-2" />
          <p className="font-semibold text-slate-900 text-sm">Visit Lab</p>
          <p className="text-xs text-slate-500 mt-0.5">Come to our center · Walk-in</p>
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field icon={User} label="Full name" value={props.fullName} onChange={props.setFullName} placeholder="e.g. Aarav Sharma" />
        <Field icon={Phone} label="Phone number" value={props.phone} onChange={props.setPhone} placeholder="10-digit mobile" />
        <Field icon={Mail} label="Email" value={props.email} onChange={props.setEmail} placeholder="you@example.com" type="email" />
        {props.collectionType === 'home' && (
          <div className="sm:col-span-2">
            <Label icon={MapPin}>Collection address</Label>
            <textarea
              value={props.address}
              onChange={(e) => props.setAddress(e.target.value)}
              rows={2}
              placeholder="House no, street, area, city, PIN"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-100 outline-none text-sm transition-colors"
            />
          </div>
        )}
        <div className="sm:col-span-2">
          <Label>Notes for phlebotomist (optional)</Label>
          <textarea
            value={props.notes}
            onChange={(e) => props.setNotes(e.target.value)}
            rows={2}
            placeholder="e.g. landmark, gate code, medical history"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-100 outline-none text-sm transition-colors"
          />
        </div>
      </div>
    </div>
  );
}

function Step3({ date, setDate, time, setTime }: { date: string; setDate: (v: string) => void; time: string; setTime: (v: string) => void }) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-900 mb-1">Pick a date & time</h2>
      <p className="text-sm text-slate-500 mb-5">Home collection slots: 6–11:30 AM & 4–6:30 PM.</p>

      <div className="mb-5">
        <Label icon={CalendarCheck}>Appointment date</Label>
        <input
          type="date"
          min={minBookingDate()}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full sm:w-64 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-100 outline-none text-sm transition-colors"
        />
      </div>

      <div>
        <Label icon={Clock}>Available time slots</Label>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
          {TIME_SLOTS.map((slot) => (
            <button
              key={slot}
              onClick={() => setTime(slot)}
              className={`py-2.5 rounded-xl text-sm font-medium border transition-all ${
                time === slot
                  ? 'bg-fuchsia-600 text-white border-fuchsia-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-fuchsia-300'
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ConfirmationView({
  appointment, tests, onReset,
}: {
  appointment: Appointment;
  tests: Test[];
  onReset: () => void;
}) {
  const selectedTests = tests.filter((t) => appointment.test_ids?.includes(t.id));
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 px-6 py-8 text-center text-white">
          <span className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3">
            <Check className="w-7 h-7" />
          </span>
          <h1 className="text-2xl font-bold">Booking Confirmed!</h1>
          <p className="text-emerald-50 text-sm mt-1">Your appointment has been scheduled successfully.</p>
        </div>

        <div className="p-6 sm:p-8">
          <div className="bg-fuchsia-50 border border-fuchsia-100 rounded-xl p-4 mb-6 text-center">
            <p className="text-xs text-fuchsia-600 font-semibold uppercase tracking-wider">Your Booking Reference</p>
            <p className="text-2xl font-bold text-fuchsia-700 mt-1 tracking-wider">{appointment.reference}</p>
            <p className="text-xs text-slate-500 mt-2">Save this reference to download your report later.</p>
          </div>

          <div className="space-y-3 text-sm">
            <Row label="Patient" value={appointment.full_name} />
            <Row label="Phone" value={appointment.phone} />
            <Row label="Email" value={appointment.email} />
            <Row label="Collection" value={appointment.collection_type === 'home' ? 'Home Collection' : 'Visit Lab'} />
            {appointment.address && <Row label="Address" value={appointment.address} />}
            <Row label="Date" value={`${appointment.appointment_date} at ${appointment.appointment_time}`} />
            <Row label="Total" value={formatINR(Number(appointment.total_price))} />
          </div>

          {selectedTests.length > 0 && (
            <div className="mt-5">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Tests Booked</p>
              <div className="space-y-2">
                {selectedTests.map((t) => (
                  <div key={t.id} className="flex items-center gap-2 text-sm text-slate-700">
                    <FlaskConical className="w-3.5 h-3.5 text-fuchsia-500" /> {t.name}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex items-start gap-2 px-4 py-3 rounded-xl bg-amber-50 border border-amber-100 text-amber-800 text-xs">
            <Info className="w-4 h-4 mt-0.5 shrink-0" />
            <span>
              A confirmation has been sent to your email. Your report will be ready within 12–48 hours
              after sample collection. Use the reference above to download it.
            </span>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              onClick={onReset}
              className="flex-1 py-3 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-semibold text-sm transition-colors"
            >
              Book Another Test
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 py-2 border-b border-slate-100 last:border-0">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-900 text-right">{value}</span>
    </div>
  );
}

function Label({ icon: Icon, children }: { icon?: typeof User; children: React.ReactNode }) {
  return (
    <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
      {Icon && <Icon className="w-3.5 h-3.5 text-slate-400" />} {children}
    </label>
  );
}

function Field({
  icon: Icon, label, value, onChange, placeholder, type = 'text',
}: {
  icon: typeof User;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <Label icon={Icon}>{label}</Label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-100 outline-none text-sm transition-colors"
      />
    </div>
  );
}
