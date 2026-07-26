import { Crown, Gift, MessageCircle, Phone, Percent, Sparkles } from 'lucide-react';

type Props = {
  onBook: () => void;
};

export default function SupportDiscountsSection({ onBook }: Props) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-fuchsia-100 text-fuchsia-700 text-xs font-semibold mb-4">
          <Gift className="w-3.5 h-3.5" /> Support & Savings
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Membership & Discounts</h2>
        <p className="mt-3 text-slate-600">
          Priority service, recurring savings, and real humans ready to help — anytime.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5 mb-10">
        <div className="relative rounded-2xl p-6 bg-gradient-to-br from-fuchsia-700 to-fuchsia-900 text-white overflow-hidden">
          <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full" />
          <span className="relative w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center mb-4">
            <Crown className="w-5 h-5 text-white" />
          </span>
          <h3 className="relative font-bold text-lg">Lifetime Membership</h3>
          <p className="relative text-fuchsia-100 text-sm mt-1">One-time fee. Priority service forever.</p>
          <ul className="relative mt-4 space-y-2 text-sm text-fuchsia-50">
            <li className="flex items-center gap-2"><Percent className="w-4 h-4" /> Flat 25% off every test & package</li>
            <li className="flex items-center gap-2"><Sparkles className="w-4 h-4" /> Priority home collection slots</li>
            <li className="flex items-center gap-2"><Crown className="w-4 h-4" /> Free annual full-body checkup</li>
            <li className="flex items-center gap-2"><Gift className="w-4 h-4" /> Exclusive seasonal offers</li>
          </ul>
          <button
            onClick={onBook}
            className="relative mt-5 w-full py-2.5 rounded-xl bg-white text-fuchsia-700 font-semibold text-sm hover:bg-fuchsia-50 transition-colors"
          >
            Become a Member
          </button>
        </div>

        <div className="rounded-2xl p-6 bg-white border border-slate-100 shadow-sm">
          <span className="w-11 h-11 rounded-xl bg-amber-50 flex items-center justify-center mb-4">
            <Gift className="w-5 h-5 text-amber-600" />
          </span>
          <h3 className="font-bold text-lg text-slate-900">Seasonal Offers</h3>
          <p className="text-sm text-slate-500 mt-1">Limited-time deals throughout the year.</p>
          <div className="mt-4 space-y-3">
            <OfferRow label="Monsoon Health Pack" desc="Full body check at 40% off" badge="Live" />
            <OfferRow label="Diabetes Awareness Month" desc="HbA1c + Glucose at ₹499" badge="Nov" />
            <OfferRow label="New Year Wellness" desc="Advanced Wellness 30% off" badge="Jan" />
          </div>
        </div>

        <div className="rounded-2xl p-6 bg-white border border-slate-100 shadow-sm">
          <span className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center mb-4">
            <Percent className="w-5 h-5 text-emerald-600" />
          </span>
          <h3 className="font-bold text-lg text-slate-900">Loyalty Discounts</h3>
          <p className="text-sm text-slate-500 mt-1">The more you test, the more you save.</p>
          <div className="mt-4 space-y-2.5 text-sm">
            <div className="flex justify-between"><span className="text-slate-600">2nd booking</span><span className="font-semibold text-slate-900">10% off</span></div>
            <div className="flex justify-between"><span className="text-slate-600">5th booking</span><span className="font-semibold text-slate-900">15% off</span></div>
            <div className="flex justify-between"><span className="text-slate-600">10th booking</span><span className="font-semibold text-slate-900">20% off + free consult</span></div>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <a
          href="https://wa.me/918001234567"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 hover:shadow-md transition-shadow"
        >
          <span className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <MessageCircle className="w-6 h-6" />
          </span>
          <div>
            <p className="font-semibold text-emerald-900">Chat on WhatsApp</p>
            <p className="text-sm text-emerald-700">Quick answers, test guidance, and booking help.</p>
          </div>
        </a>
        <a
          href="tel:18002005227"
          className="group flex items-center gap-4 p-5 rounded-2xl bg-fuchsia-50 border border-fuchsia-200 hover:shadow-md transition-shadow"
        >
          <span className="w-12 h-12 rounded-xl bg-fuchsia-600 text-white flex items-center justify-center shrink-0">
            <Phone className="w-6 h-6" />
          </span>
          <div>
            <p className="font-semibold text-fuchsia-900">Call 1800-200-LABS</p>
            <p className="text-sm text-fuchsia-700">24/7 toll-free support from our clinical team.</p>
          </div>
        </a>
      </div>
    </section>
  );
}

function OfferRow({ label, desc, badge }: { label: string; desc: string; badge: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 last:border-0">
      <div>
        <p className="text-sm font-medium text-slate-900">{label}</p>
        <p className="text-xs text-slate-500">{desc}</p>
      </div>
      <span className="text-[11px] font-bold px-2 py-1 rounded-full bg-amber-100 text-amber-800 whitespace-nowrap">{badge}</span>
    </div>
  );
}
