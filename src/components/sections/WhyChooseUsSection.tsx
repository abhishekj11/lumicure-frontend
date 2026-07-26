import { GraduationCap, Microscope, Lock, Headphones, Award, HeartHandshake } from 'lucide-react';

const FEATURES = [
  {
    icon: GraduationCap,
    title: 'Postgraduate Lab Technicians',
    desc: 'Every sample is handled by technicians with MSc or PhD-level expertise in pathology and microbiology.',
  },
  {
    icon: Microscope,
    title: 'State-of-the-Art Equipment',
    desc: 'We invest in fully automated, NABL-calibrated analysers for consistent, high-throughput accuracy.',
  },
  {
    icon: Award,
    title: 'Strict Quality Control',
    desc: 'Daily internal QC runs and external proficiency testing ensure every result you can trust.',
  },
  {
    icon: Lock,
    title: 'Secure Digital Reports',
    desc: 'Reports are encrypted, access-controlled by booking reference, and never shared without consent.',
  },
  {
    icon: HeartHandshake,
    title: 'Patient Confidentiality',
    desc: 'Your data stays private. We follow HIPAA-aligned data protection at every step of the process.',
  },
  {
    icon: Headphones,
    title: '24/7 Customer Support',
    desc: 'Round-the-clock help via phone, WhatsApp, and email — plus personalized care from our clinical team.',
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="bg-slate-900 py-16 sm:py-20 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
        backgroundSize: '32px 32px',
      }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-fuchsia-600/30 text-fuchsia-200 text-xs font-semibold mb-4">
            <Award className="w-3.5 h-3.5" /> Why Lumicure
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Why Patients Choose Us</h2>
          <p className="mt-3 text-slate-300">
            Six reasons over 2 million patients trust Lumicure Laboratory with their health.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl p-6 bg-slate-800/60 border border-slate-700 hover:bg-slate-800 hover:border-fuchsia-600/40 transition-colors">
              <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-fuchsia-600 to-fuchsia-800 flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5 text-white" />
              </span>
              <h3 className="font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
