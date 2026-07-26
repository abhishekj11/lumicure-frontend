import AtomIcon from '@/components/AtomIcon';

type Props = {
  active: 'home' | 'book' | 'reports' | 'tests';
  onNavigate: (page: 'home' | 'book' | 'reports' | 'tests') => void;
};

export default function Navbar({ active, onNavigate }: Props) {
  const links: { key: Props['active']; label: string }[] = [
    { key: 'home', label: 'Home' },
    { key: 'tests', label: 'Tests & Packages' },
    { key: 'book', label: 'Book Appointment' },
    { key: 'reports', label: 'Download Report' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-fuchsia-100 shadow-sm shadow-fuchsia-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 group"
        >
          <span className="w-10 h-10 rounded-xl bg-white border-2 border-fuchsia-400 flex items-center justify-center shadow-sm shadow-fuchsia-200 group-hover:scale-105 transition-transform">
            <AtomIcon className="w-6 h-6 text-fuchsia-500" />
          </span>
          <span className="font-bold text-lg tracking-tight text-slate-900">
            Lumi<span className="text-fuchsia-600">Cure</span>
            <span className="ml-1 font-medium text-slate-500 text-base">Laboratory</span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <button
              key={l.key}
              onClick={() => onNavigate(l.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                active === l.key
                  ? 'text-fuchsia-700 bg-fuchsia-50'
                  : 'text-slate-600 hover:text-fuchsia-700 hover:bg-fuchsia-50/60'
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => onNavigate('book')}
          className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold text-white bg-fuchsia-600 hover:bg-fuchsia-700 shadow-sm shadow-fuchsia-200 transition-colors"
        >
          Book Now
        </button>

        <select
          className="md:hidden block border border-fuchsia-200 rounded-lg px-2 py-1.5 text-sm text-slate-700 bg-white"
          value={active}
          onChange={(e) => onNavigate(e.target.value as Props['active'])}
        >
          {links.map((l) => (
            <option key={l.key} value={l.key}>
              {l.label}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
}
