import { useMemo, useState } from 'react';
import { Search, Clock, Droplet, FlaskConical } from 'lucide-react';
import type { Test } from '@/lib/supabase';
import { formatINR } from '@/lib/format';

type Props = {
  tests: Test[];
  onBook: (test: Test) => void;
};

export default function TestsPage({ tests, onBook }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const set = new Set<string>(tests.map((t) => t.category));
    return ['All', ...Array.from(set)];
  }, [tests]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tests.filter((t) => {
      const matchesCat = category === 'All' || t.category === category;
      const matchesQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [tests, query, category]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Tests & Packages</h1>
        <p className="mt-3 text-slate-600">
          Browse our full catalog of diagnostic tests and health checkup packages.
        </p>
      </div>

      {/* Search + filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tests, e.g. thyroid, diabetes, CBC..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-100 outline-none text-sm transition-colors"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 -mb-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                category === c
                  ? 'bg-fuchsia-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-fuchsia-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-slate-500">
          <FlaskConical className="w-10 h-10 mx-auto mb-3 text-slate-300" />
          <p>No tests found. Try a different search.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((t) => (
            <div
              key={t.id}
              className="group bg-white rounded-2xl border border-slate-100 p-6 hover:border-fuchsia-200 hover:shadow-lg hover:shadow-fuchsia-100/50 transition-all flex flex-col"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs font-semibold text-fuchsia-600 bg-fuchsia-50 px-2.5 py-1 rounded-full">
                  {t.category}
                </span>
                {t.popular && (
                  <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                    Popular
                  </span>
                )}
              </div>
              <h3 className="font-semibold text-slate-900 text-lg leading-snug mb-2">{t.name}</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-4 flex-1">{t.description}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500 mb-5">
                <span className="flex items-center gap-1.5">
                  <Droplet className="w-3.5 h-3.5 text-fuchsia-400" /> {t.sample_type}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-fuchsia-400" /> {t.report_tat}
                </span>
                <span className="flex items-center gap-1.5">
                  <FlaskConical className="w-3.5 h-3.5 text-fuchsia-400" /> {t.fasting_required ? 'Fasting required' : 'No fasting'}
                </span>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-xl font-bold text-slate-900">{formatINR(t.price)}</span>
                <button
                  onClick={() => onBook(t)}
                  className="px-4 py-2 rounded-lg bg-fuchsia-600 hover:bg-fuchsia-700 text-white text-sm font-semibold transition-colors"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
