import { useState } from 'react';
import { BookOpen, ChevronDown, Droplet, UtensilsCrossed, FlaskConical, Clock } from 'lucide-react';

const GUIDES = [
  {
    icon: UtensilsCrossed,
    title: 'Fasting Requirements',
    desc: 'Most blood tests (glucose, lipid profile, liver function) require 8–12 hours of fasting. Drink water, but avoid food, coffee, tea, and gum. Non-fasting tests like CBC and thyroid can be done anytime.',
  },
  {
    icon: Droplet,
    title: 'Sample Handling',
    desc: 'Blood is drawn into sterile, vacuum-sealed tubes colour-coded by test type. Samples are labelled at your bedside and transported in temperature-controlled boxes to preserve integrity.',
  },
  {
    icon: FlaskConical,
    title: 'Patient Preparation',
    desc: 'Stay hydrated before collection unless advised otherwise. Avoid strenuous exercise for 24 hours. Inform the phlebotomist about any medications or supplements you are taking.',
  },
  {
    icon: Clock,
    title: 'Best Time to Test',
    desc: 'Morning slots (6–9 AM) are ideal for fasting tests. Hormone and vitamin panels are most accurate when drawn between 8–10 AM. Book a slot that fits your routine.',
  },
];

const FAQS = [
  {
    q: 'Do I need to fast before my blood test?',
    a: 'It depends on the test. Fasting tests like glucose, lipid profile, and liver function require 8–12 hours of no food or drink (water is allowed). Tests like CBC, thyroid, and HbA1c do not require fasting. We will remind you of fasting rules when you book.',
  },
  {
    q: 'How much blood is collected?',
    a: 'Typically only 5–10 mL (about 1–2 teaspoons) is drawn, depending on the number of tests. Your body replaces this volume within 24 hours. It is completely safe for healthy adults.',
  },
  {
    q: 'Is the blood collection painful?',
    a: 'You will feel a brief pinprick when the needle is inserted — similar to a quick insect bite. Our trained phlebotomists use fine needles and a gentle technique to minimise discomfort. Any soreness fades within minutes.',
  },
  {
    q: 'How should I prepare for home collection?',
    a: 'For fasting tests, book an early-morning slot and do not eat after dinner the night before. Keep your arm warm and stay hydrated. Have a comfortable seat ready — collection takes about 5 minutes.',
  },
  {
    q: 'Can I take my regular medications before a test?',
    a: 'Most medications can be taken with water, but some (like diabetes or hormone drugs) may affect results. Always tell us about your medications when booking — our team will advise you precisely.',
  },
  {
    q: 'How do I receive my report?',
    a: 'Reports are delivered online. You will receive an email notification when ready, and you can download a print-ready PDF from our website using your booking reference and phone number.',
  },
];

export default function KnowledgeHubSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-fuchsia-100 text-fuchsia-700 text-xs font-semibold mb-4">
          <BookOpen className="w-3.5 h-3.5" /> Knowledge Hub
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Blood Collection, Explained</h2>
        <p className="mt-3 text-slate-600">
          Everything you need to know before your test — preparation, sample handling, and what to expect.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5 mb-16">
        {GUIDES.map((g) => (
          <div key={g.title} className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-lg hover:shadow-fuchsia-100/50 transition-shadow">
            <span className="w-11 h-11 rounded-xl bg-fuchsia-50 flex items-center justify-center mb-4">
              <g.icon className="w-5 h-5 text-fuchsia-600" />
            </span>
            <h3 className="font-semibold text-slate-900 mb-2">{g.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{g.desc}</p>
          </div>
        ))}
      </div>

      <div className="max-w-3xl mx-auto">
        <h3 className="text-xl font-semibold text-slate-900 mb-5 text-center">Frequently Asked Questions</h3>
        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className={`rounded-xl border transition-colors ${isOpen ? 'border-fuchsia-200 bg-fuchsia-50/30' : 'border-slate-200 bg-white'}`}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-medium text-slate-900 text-sm">{f.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <p className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">{f.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
