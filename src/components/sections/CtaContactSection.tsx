import { useState } from 'react';
import { CalendarCheck, Mail, Phone, Send, Loader2, CheckCircle2, AlertCircle, Bell } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Props = {
  onBook: () => void;
};

export default function CtaContactSection({ onBook }: Props) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: 'General Enquiry', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [subEmail, setSubEmail] = useState('');
  const [subName, setSubName] = useState('');
  const [subSubmitting, setSubSubmitting] = useState(false);
  const [subDone, setSubDone] = useState(false);
  const [subError, setSubError] = useState<string | null>(null);

  const submitContact = async () => {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email, and message.');
      return;
    }
    if (!/.+@.+\..+/.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const { error: insErr } = await supabase.from('contact_messages').insert({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim() || null,
        subject: form.subject,
        message: form.message.trim(),
      });
      if (insErr) throw insErr;
      setSubmitted(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const subscribe = async () => {
    if (!/.+@.+\..+/.test(subEmail)) {
      setSubError('Please enter a valid email address.');
      return;
    }
    setSubSubmitting(true);
    setSubError(null);
    try {
      const { error: insErr } = await supabase.from('subscribers').insert({
        email: subEmail.trim().toLowerCase(),
        name: subName.trim() || null,
      });
      if (insErr) {
        // unique constraint = already subscribed, treat as success
        if (insErr.code === '23505') {
          setSubDone(true);
        } else {
          throw insErr;
        }
      } else {
        setSubDone(true);
      }
    } catch (e) {
      setSubError(e instanceof Error ? e.message : 'Failed to subscribe. Please try again.');
    } finally {
      setSubSubmitting(false);
    }
  };

  return (
    <section className="bg-gradient-to-br from-fuchsia-50 via-white to-fuchsia-50/40 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Big CTA */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-fuchsia-700 to-fuchsia-900 px-8 py-12 sm:px-14 sm:py-14 text-center mb-16">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }} />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Ready to book your test?</h2>
            <p className="mt-3 text-fuchsia-100 max-w-xl mx-auto">
              Free home collection, certified reports, and online download — all in one place.
            </p>
            <button
              onClick={onBook}
              className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-fuchsia-700 font-semibold hover:bg-fuchsia-50 transition-colors shadow-lg"
            >
              <CalendarCheck className="w-5 h-5" /> Book Your Test
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact form */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-1">Get in Touch</h3>
            <p className="text-sm text-slate-500 mb-5">Have a question? Send us a message and we'll respond within 24 hours.</p>

            {submitted ? (
              <div className="py-10 text-center">
                <span className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                </span>
                <p className="font-semibold text-slate-900">Message sent!</p>
                <p className="text-sm text-slate-500 mt-1">We'll get back to you at {form.email} shortly.</p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', phone: '', subject: 'General Enquiry', message: '' });
                  }}
                  className="mt-4 text-sm font-semibold text-fuchsia-700 hover:text-fuchsia-800"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="Your name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Full name" />
                  <Input label="Phone (optional)" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="10-digit mobile" icon={Phone} />
                </div>
                <Input label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="you@example.com" type="email" icon={Mail} />
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Subject</label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-100 outline-none text-sm transition-colors bg-white"
                  >
                    <option>General Enquiry</option>
                    <option>Booking Help</option>
                    <option>Report Status</option>
                    <option>Home Collection</option>
                    <option>Membership & Discounts</option>
                    <option>Feedback</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={4}
                    placeholder="How can we help you?"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-100 outline-none text-sm transition-colors"
                  />
                </div>

                {error && (
                  <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" /> {error}
                  </div>
                )}

                <button
                  onClick={submitContact}
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-semibold text-sm disabled:bg-slate-300 transition-colors"
                >
                  {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : <><Send className="w-4 h-4" /> Send Message</>}
                </button>
              </div>
            )}
          </div>

          {/* Subscribe + quick contact */}
          <div className="flex flex-col gap-6">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 sm:p-8 text-white">
              <span className="w-11 h-11 rounded-xl bg-fuchsia-600 flex items-center justify-center mb-4">
                <Bell className="w-5 h-5 text-white" />
              </span>
              <h3 className="text-xl font-bold">Subscribe for Health Tips & Offers</h3>
              <p className="text-sm text-slate-300 mt-1 mb-5">
                Get monthly health insights, seasonal discount codes, and reminders for your checkups — straight to your inbox.
              </p>

              {subDone ? (
                <div className="py-6 text-center bg-white/10 rounded-xl">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <p className="font-semibold">You're subscribed!</p>
                  <p className="text-xs text-slate-300 mt-1">Watch out for health tips and exclusive offers.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={subName}
                    onChange={(e) => setSubName(e.target.value)}
                    placeholder="Your name (optional)"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-400 text-sm outline-none focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-500/30 transition-colors"
                  />
                  <input
                    type="email"
                    value={subEmail}
                    onChange={(e) => setSubEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-400 text-sm outline-none focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-500/30 transition-colors"
                  />
                  {subError && (
                    <p className="text-xs text-fuchsia-300 flex items-center gap-1.5"><AlertCircle className="w-3.5 h-3.5" /> {subError}</p>
                  )}
                  <button
                    onClick={subscribe}
                    disabled={subSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-semibold text-sm disabled:bg-slate-600 transition-colors"
                  >
                    {subSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Subscribing...</> : <><Bell className="w-4 h-4" /> Subscribe</>}
                  </button>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8">
              <h3 className="font-bold text-slate-900 mb-4">Reach Us Directly</h3>
              <div className="space-y-3 text-sm">
                <a href="tel:18002005227" className="flex items-center gap-3 text-slate-700 hover:text-fuchsia-700 transition-colors">
                  <span className="w-9 h-9 rounded-lg bg-fuchsia-50 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-fuchsia-600" />
                  </span>
                  1800-200-LABS (toll-free, 24/7)
                </a>
                <a href="mailto:care@lumicurelab.in" className="flex items-center gap-3 text-slate-700 hover:text-fuchsia-700 transition-colors">
                  <span className="w-9 h-9 rounded-lg bg-fuchsia-50 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-fuchsia-600" />
                  </span>
                  care@lumicurelab.in
                </a>
                <a href="https://wa.me/918001234567" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-700 hover:text-emerald-700 transition-colors">
                  <span className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                    <Send className="w-4 h-4 text-emerald-600" />
                  </span>
                  WhatsApp us at +91 80012 34567
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Input({
  label, value, onChange, placeholder, type = 'text', icon: Icon,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  icon?: typeof Phone;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">{label}</label>
      <div className="relative">
        {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full ${Icon ? 'pl-10' : 'pl-4'} pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-100 outline-none text-sm transition-colors`}
        />
      </div>
    </div>
  );
}
