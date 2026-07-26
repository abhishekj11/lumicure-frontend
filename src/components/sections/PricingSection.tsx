import { Check, Star, Tag, ArrowRight } from 'lucide-react';
import type { Test, Package } from '@/lib/supabase';
import { formatINR } from '@/lib/format';

type Props = {
  tests: Test[];
  packages: Package[];
  onBook: (test?: Test) => void;
  onBookPackage: (pkg: Package) => void;
};

export default function PricingSection({ tests, packages, onBook, onBookPackage }: Props) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-fuchsia-100 text-fuchsia-700 text-xs font-semibold mb-4">
          <Tag className="w-3.5 h-3.5" /> Transparent Pricing
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Test Pricing & Packages</h2>
        <p className="mt-3 text-slate-600">
          Pay only for what you need, or save up to 30% with our curated bundles.
        </p>
      </div>

      <div className="mb-16">
        <h3 className="text-xl font-semibold text-slate-900 mb-5">Individual Tests</h3>
        <div className="overflow-x-auto rounded-2xl border border-slate-100 shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <th className="text-left px-5 py-3.5 font-medium">Test</th>
                <th className="text-left px-5 py-3.5 font-medium hidden sm:table-cell">Category</th>
                <th className="text-left px-5 py-3.5 font-medium hidden md:table-cell">Sample</th>
                <th className="text-left px-5 py-3.5 font-medium hidden md:table-cell">Report In</th>
                <th className="text-right px-5 py-3.5 font-medium">Price</th>
                <th className="px-5 py-3.5"></th>
              </tr>
            </thead>
            <tbody>
              {tests.map((t) => (
                <tr key={t.id} className="border-t border-slate-100 hover:bg-fuchsia-50/30 transition-colors">
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-slate-900">{t.name}</p>
                    {t.fasting_required && (
                      <span className="text-[11px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded mt-0.5 inline-block">Fasting</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-slate-500 hidden sm:table-cell">{t.category}</td>
                  <td className="px-5 py-3.5 text-slate-500 hidden md:table-cell">{t.sample_type}</td>
                  <td className="px-5 py-3.5 text-slate-500 hidden md:table-cell">{t.report_tat}</td>
                  <td className="px-5 py-3.5 text-right font-semibold text-slate-900">{formatINR(t.price)}</td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      onClick={() => onBook(t)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold text-fuchsia-700 bg-fuchsia-50 hover:bg-fuchsia-100 transition-colors"
                    >
                      Book
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mb-12">
        <h3 className="text-xl font-semibold text-slate-900 mb-5">Health Checkup Packages</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((pkg) => {
            const savings = pkg.original_price - pkg.price;
            const pct = pkg.original_price > 0 ? Math.round((savings / pkg.original_price) * 100) : 0;
            return (
              <div
                key={pkg.id}
                className={`relative rounded-2xl p-6 flex flex-col transition-all ${
                  pkg.popular
                    ? 'bg-gradient-to-br from-fuchsia-700 to-fuchsia-900 text-white shadow-2xl shadow-fuchsia-200 lg:-translate-y-2'
                    : 'bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:shadow-fuchsia-100/50'
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white text-fuchsia-700 text-xs font-bold flex items-center gap-1 shadow-md">
                    <Star className="w-3 h-3 fill-fuchsia-600 text-fuchsia-600" /> MOST POPULAR
                  </span>
                )}
                <h4 className={`font-bold text-lg ${pkg.popular ? 'text-white' : 'text-slate-900'}`}>{pkg.name}</h4>
                <p className={`text-sm mt-1 ${pkg.popular ? 'text-fuchsia-100' : 'text-slate-500'}`}>{pkg.tagline}</p>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className={`text-3xl font-bold ${pkg.popular ? 'text-white' : 'text-slate-900'}`}>{formatINR(pkg.price)}</span>
                  {pkg.original_price > pkg.price && (
                    <span className={`text-sm line-through ${pkg.popular ? 'text-fuchsia-200' : 'text-slate-400'}`}>{formatINR(pkg.original_price)}</span>
                  )}
                </div>
                {pct > 0 && (
                  <span className={`mt-2 inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full self-start ${
                    pkg.popular ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-700'
                  }`}>
                    <Tag className="w-3 h-3" /> Save {pct}%
                  </span>
                )}
                <p className={`text-sm mt-4 leading-relaxed ${pkg.popular ? 'text-fuchsia-100' : 'text-slate-600'}`}>{pkg.description}</p>
                <div className="mt-5 space-y-2 flex-1">
                  {pkg.tests_included.map((tn) => (
                    <div key={tn} className={`flex items-start gap-2 text-sm ${pkg.popular ? 'text-fuchsia-50' : 'text-slate-700'}`}>
                      <Check className={`w-4 h-4 mt-0.5 shrink-0 ${pkg.popular ? 'text-fuchsia-200' : 'text-emerald-600'}`} />
                      <span>{tn}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => onBookPackage(pkg)}
                  className={`mt-6 w-full py-3 rounded-xl font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 ${
                    pkg.popular
                      ? 'bg-white text-fuchsia-700 hover:bg-fuchsia-50'
                      : 'bg-fuchsia-600 text-white hover:bg-fuchsia-700'
                  }`}
                >
                  Book Package <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rounded-2xl p-6 bg-gradient-to-br from-emerald-50 to-emerald-100/60 border border-emerald-200">
          <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wider mb-1">First-Time Customers</p>
          <p className="text-lg font-bold text-emerald-900">15% off your first test</p>
          <p className="text-sm text-emerald-800 mt-1">New to Lumicure? Get an instant discount on any individual test or package.</p>
        </div>
        <div className="rounded-2xl p-6 bg-gradient-to-br from-amber-50 to-amber-100/60 border border-amber-200">
          <p className="text-xs font-semibold text-amber-700 uppercase tracking-wider mb-1">Lifetime Members</p>
          <p className="text-lg font-bold text-amber-900">Flat 25% off, every visit</p>
          <p className="text-sm text-amber-800 mt-1">Join our lifetime membership for priority service and recurring discounts.</p>
        </div>
      </div>
    </section>
  );
}
