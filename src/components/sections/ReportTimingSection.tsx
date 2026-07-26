import { Clock, Zap, ShieldCheck, BarChart3 } from 'lucide-react';

const TIMING_DATA = [
  { test: 'Complete Blood Count (CBC)', time: '12 hours', icon: '🩸' },
  { test: 'Blood Glucose (Fasting)', time: '6 hours', icon: '🍬' },
  { test: 'Lipid Profile', time: '24 hours', icon: '❤️' },
  { test: 'Liver Function Test', time: '12 hours', icon: '🫀' },
  { test: 'Thyroid Profile', time: '24 hours', icon: '🦋' },
  { test: 'HbA1c (Glycated Hemoglobin)', time: '24 hours', icon: '📊' },
  { test: 'Hormone Tests', time: '48 hours', icon: '⚗️' },
  { test: 'Vitamin D / B12', time: '24–48 hours', icon: '💊' },
  { test: 'Full Body Checkup', time: '48 hours', icon: '🏥' },
];

export default function ReportTimingSection() {
  return (
    <section className="bg-gradient-to-br from-slate-50 to-fuchsia-50/40 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-fuchsia-100 text-fuchsia-700 text-xs font-semibold mb-4">
            <Clock className="w-3.5 h-3.5" /> Report Turnaround
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Fast, Reliable, Accurate</h2>
          <p className="mt-3 text-slate-600">
            Most reports are delivered within 24 hours. Know exactly when to expect your results.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TIMING_DATA.map((r) => (
            <div key={r.test} className="bg-white rounded-xl border border-slate-100 p-4 flex items-center gap-4 hover:shadow-md hover:shadow-fuchsia-100/50 transition-shadow">
              <span className="w-11 h-11 rounded-xl bg-fuchsia-50 flex items-center justify-center text-xl shrink-0">{r.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 leading-snug">{r.test}</p>
                <p className="text-xs text-slate-500 mt-0.5">Report ready in</p>
              </div>
              <span className="text-sm font-bold text-fuchsia-700 whitespace-nowrap">{r.time}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 grid sm:grid-cols-3 gap-4">
          {[
            { icon: Zap, title: 'Fast', desc: 'Automated analysers deliver most results within a day.' },
            { icon: ShieldCheck, title: 'Reliable', desc: 'Every sample is processed with strict quality control protocols.' },
            { icon: BarChart3, title: 'Accurate', desc: 'NABL-accredited methods validated by certified pathologists.' },
          ].map((f) => (
            <div key={f.title} className="text-center px-4">
              <span className="w-12 h-12 rounded-2xl bg-fuchsia-600 text-white flex items-center justify-center mx-auto mb-3">
                <f.icon className="w-6 h-6" />
              </span>
              <h3 className="font-semibold text-slate-900">{f.title}</h3>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
