import { ShieldCheck, Clock, Home as HomeIcon, FileDown, Search, CalendarCheck, FlaskConical } from 'lucide-react';
import AtomIcon from '@/components/AtomIcon';
import type { Test, Package } from '@/lib/supabase';
import { formatINR } from '@/lib/format';
import PricingSection from '@/components/sections/PricingSection';
import ReportTimingSection from '@/components/sections/ReportTimingSection';
import KnowledgeHubSection from '@/components/sections/KnowledgeHubSection';
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection';
import SupportDiscountsSection from '@/components/sections/SupportDiscountsSection';
import CtaContactSection from '@/components/sections/CtaContactSection';

type Props = {
  tests: Test[];
  packages: Package[];
  onBook: (test?: Test) => void;
  onBookPackage: (pkg: Package) => void;
  onNavigate: (page: 'home' | 'book' | 'reports' | 'tests') => void;
};

export default function Home({ tests, packages, onBook, onBookPackage, onNavigate }: Props) {
  const popular = tests.filter((t) => t.popular).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-fuchsia-50 via-white to-fuchsia-50/40">
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #be123c 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fuchsia-100 text-fuchsia-700 text-xs font-semibold mb-5">
              <ShieldCheck className="w-3.5 h-3.5" /> NABL-Accredited · 2M+ Patients Served
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              Blood tests at your doorstep.
              <span className="block text-fuchsia-600 mt-2">Reports in your inbox.</span>
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl">
              Book free home sample collection in under a minute. Get accurate,
              certified lab reports online — download them anytime, anywhere.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('book')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-semibold shadow-lg shadow-fuchsia-200 transition-all hover:shadow-xl hover:shadow-fuchsia-300 hover:-translate-y-0.5"
              >
                <CalendarCheck className="w-5 h-5" /> Book Appointment
              </button>
              <button
                onClick={() => onNavigate('reports')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-fuchsia-50 text-fuchsia-700 font-semibold border border-fuchsia-200 transition-colors"
              >
                <FileDown className="w-5 h-5" /> Download Report
              </button>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-500">
              <span className="flex items-center gap-2"><HomeIcon className="w-4 h-4 text-fuchsia-500" /> Free home collection</span>
              <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-fuchsia-500" /> Reports in 12–48 hrs</span>
              <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-fuchsia-500" /> Certified pathologists</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-6 -right-6 w-64 h-64 bg-fuchsia-200/40 rounded-full blur-3xl" />
            <div className="relative bg-white rounded-3xl shadow-2xl shadow-fuchsia-200/50 border border-fuchsia-100 p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-12 h-12 rounded-2xl bg-fuchsia-600 flex items-center justify-center">
                  <AtomIcon className="w-7 h-7 text-white" />
                </span>
                <div>
                  <p className="font-bold text-slate-900">Sample Collection Kit</p>
                  <p className="text-xs text-slate-500">Sterile · Sealed · Safe</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Trained phlebotomist visit', val: 'Included' },
                  { label: 'On-time arrival', val: '98.7%' },
                  { label: 'Report delivery', val: 'Online + Email' },
                  { label: 'Home collection fee', val: 'Free' },
                ].map((r) => (
                  <div key={r.label} className="flex items-center justify-between py-2.5 border-b border-slate-100 last:border-0">
                    <span className="text-sm text-slate-600">{r.label}</span>
                    <span className="text-sm font-semibold text-slate-900">{r.val}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => onNavigate('book')}
                className="mt-6 w-full py-3 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-semibold transition-colors"
              >
                Schedule Collection
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-fuchsia-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { n: '2M+', l: 'Patients served' },
            { n: '500+', l: 'Tests available' },
            { n: '45 min', l: 'Avg. collection time' },
            { n: '24 hrs', l: 'Report turnaround' },
          ].map((s) => (
            <div key={s.l}>
              <p className="text-3xl sm:text-4xl font-bold">{s.n}</p>
              <p className="text-fuchsia-100 text-sm mt-1">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">How it works</h2>
          <p className="mt-3 text-slate-600">From booking to report in four simple steps.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Search, title: 'Choose your test', desc: 'Browse 500+ tests and health packages tailored to your needs.' },
            { icon: CalendarCheck, title: 'Book a slot', desc: 'Pick a date and time for free home collection or an in-lab visit.' },
            { icon: FlaskConical, title: 'Sample collected', desc: 'A trained phlebotomist visits you at your chosen time.' },
            { icon: FileDown, title: 'Download report', desc: 'Get your certified report online and download it instantly.' },
          ].map((s, i) => (
            <div key={s.title} className="relative bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-lg hover:shadow-fuchsia-100/50 transition-shadow">
              <span className="absolute top-4 right-5 text-5xl font-bold text-fuchsia-50 select-none">{i + 1}</span>
              <span className="relative w-12 h-12 rounded-2xl bg-fuchsia-50 flex items-center justify-center mb-4">
                <s.icon className="w-6 h-6 text-fuchsia-600" />
              </span>
              <h3 className="relative font-semibold text-slate-900 mb-1.5">{s.title}</h3>
              <p className="relative text-sm text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular tests */}
      {popular.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Popular tests</h2>
              <p className="mt-2 text-slate-600">Most-booked tests this month.</p>
            </div>
            <button
              onClick={() => onNavigate('tests')}
              className="text-sm font-semibold text-fuchsia-700 hover:text-fuchsia-800 hidden sm:inline-flex items-center gap-1"
            >
              View all tests →
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {popular.map((t) => (
              <div
                key={t.id}
                className="group bg-white rounded-2xl border border-slate-100 p-5 hover:border-fuchsia-200 hover:shadow-lg hover:shadow-fuchsia-100/50 transition-all flex flex-col"
              >
                <span className="text-xs font-semibold text-fuchsia-600 bg-fuchsia-50 px-2.5 py-1 rounded-full self-start mb-3">
                  {t.category}
                </span>
                <h3 className="font-semibold text-slate-900 leading-snug mb-2">{t.name}</h3>
                <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 mb-4 flex-1">{t.description}</p>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
                  <span className="flex items-center gap-1 text-fuchsia-500"><Clock className="w-3.5 h-3.5" /> {t.report_tat}</span>
                  <span>{t.fasting_required ? 'Fasting' : 'No fasting'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-slate-900">{formatINR(t.price)}</span>
                  <button
                    onClick={() => onBook(t)}
                    className="px-3.5 py-2 rounded-lg bg-fuchsia-600 hover:bg-fuchsia-700 text-white text-sm font-semibold transition-colors"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Pricing & Packages */}
      <PricingSection tests={tests} packages={packages} onBook={onBook} onBookPackage={onBookPackage} />

      {/* Report Timing */}
      <ReportTimingSection />

      {/* Knowledge Hub */}
      <KnowledgeHubSection />

      {/* Why Choose Us */}
      <WhyChooseUsSection />

      {/* Support & Discounts */}
      <SupportDiscountsSection onBook={() => onNavigate('book')} />

      {/* CTA + Contact + Subscribe */}
      <CtaContactSection onBook={() => onNavigate('book')} />
    </div>
  );
}
