import { Droplet, Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-fuchsia-600 to-fuchsia-800 flex items-center justify-center">
              <Droplet className="w-5 h-5 text-white" fill="white" />
            </span>
            <span className="font-bold text-lg text-white">
              Lumicure Laboratory
            </span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            NABL-accredited diagnostic lab trusted by over 2 million patients.
            Accurate results, fast turnaround, and free home sample collection.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Services
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>Blood Sample Collection</li>
            <li>Home Collection</li>
            <li>Health Checkup Packages</li>
            <li>Online Report Download</li>
            <li>Corporate Wellness</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Contact
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 mt-0.5 text-fuchsia-400 shrink-0" />
              <span>1800-200-LABS (5227)</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 mt-0.5 text-fuchsia-400 shrink-0" />
              <span>care@lumicurelab.in</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 text-fuchsia-400 shrink-0" />
              <span>42 Health Avenue, Bengaluru, KA 560001</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 mt-0.5 text-fuchsia-400 shrink-0" />
              <span>Open 7 days · 6:00 AM – 9:00 PM</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Accreditations
          </h4>
          <div className="flex flex-wrap gap-2">
            {['NABL', 'ISO 9001', 'CAP', 'NABH'].map((b) => (
              <span
                key={b}
                className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200"
              >
                {b}
              </span>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Reports signed by certified pathologists. All data encrypted and confidential.
          </p>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-xs text-slate-500 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} Lumicure Laboratory. All rights reserved.</span>
          <span>For demonstration purposes only — not a real medical service.</span>
        </div>
      </div>
    </footer>
  );
}
