import { useState } from 'react';
import {
  Search, Loader2, FileDown, FileText, AlertCircle, Info, CheckCircle2,
  Droplet, Calendar, Clock, User, Hash,
} from 'lucide-react';
import { supabase, type Report, type Appointment } from '@/lib/supabase';
import { downloadReportPDF } from '@/lib/report';
import { formatDate, formatINR } from '@/lib/format';

export default function ReportsPage() {
  const [reference, setReference] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [searched, setSearched] = useState(false);

  const lookup = async () => {
    const ref = reference.trim().toUpperCase();
    const ph = phone.trim();
    if (!ref || !ph) {
      setError('Please enter both your booking reference and phone number.');
      return;
    }
    setLoading(true);
    setError(null);
    setReport(null);
    setAppointment(null);
    setSearched(false);
    try {
      // Fetch report + appointment joined
      const { data: repData, error: repErr } = await supabase
        .from('reports')
        .select('*')
        .eq('reference', ref)
        .maybeSingle();

      if (repErr) throw repErr;

      if (!repData) {
        setSearched(true);
        setError('No report found for that reference. Check the reference and try again, or your report may still be in process.');
        return;
      }

      // Verify phone against the linked appointment (access control by booking ref + phone)
      const { data: apptData, error: apptErr } = await supabase
        .from('appointments')
        .select('*')
        .eq('reference', ref)
        .maybeSingle();

      if (apptErr) throw apptErr;

      if (apptData && apptData.phone.replace(/[\s-]/g, '') !== ph.replace(/[\s-]/g, '')) {
        setSearched(true);
        setError('The phone number does not match this booking reference.');
        return;
      }

      setReport(repData as Report);
      setAppointment(apptData as Appointment | null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
      setSearched(true);
    }
  };

  const reset = () => {
    setReference('');
    setPhone('');
    setError(null);
    setReport(null);
    setAppointment(null);
    setSearched(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Download Your Report</h1>
        <p className="mt-2 text-slate-600">
          Enter your booking reference and the phone number used at booking to access your report.
        </p>
      </div>

      {!report && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
                <Hash className="w-3.5 h-3.5 text-slate-400" /> Booking Reference
              </label>
              <input
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="e.g. LUMI-AB12CD"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-100 outline-none text-sm uppercase tracking-wider transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-slate-400" /> Phone Number
              </label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile used at booking"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-100 outline-none text-sm transition-colors"
              />
            </div>
          </div>

          <button
            onClick={lookup}
            disabled={loading}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-fuchsia-600 hover:bg-fuchsia-700 disabled:bg-slate-300 transition-colors"
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Looking up...</>
            ) : (
              <><Search className="w-4 h-4" /> Find My Report</>
            )}
          </button>

          {error && (
            <div className="mt-5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {searched && !error && !report && (
            <div className="mt-5 px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm flex items-start gap-2">
              <Info className="w-4 h-4 mt-0.5 shrink-0" />
              <span>No report found. Your report may still be in process — reports are typically ready 12–48 hours after collection.</span>
            </div>
          )}

          <div className="mt-5 px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-500 flex items-start gap-2">
            <Info className="w-3.5 h-3.5 mt-0.5 shrink-0" />
            <span>
              Demo: try reference <strong className="text-slate-700">LUMI-DEMO01</strong> with phone <strong className="text-slate-700">9876543210</strong> to see a sample report.
            </span>
          </div>
        </div>
      )}

      {report && (
        <ReportView
          report={report}
          appointment={appointment}
          onReset={reset}
        />
      )}
    </div>
  );
}

function ReportView({
  report, appointment, onReset,
}: {
  report: Report;
  appointment: Appointment | null;
  onReset: () => void;
}) {
  const params = report.parameters ?? [];
  const statusColor: Record<string, string> = {
    normal: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    low: 'text-amber-700 bg-amber-50 border-amber-200',
    high: 'text-red-700 bg-red-50 border-red-200',
  };

  return (
    <div>
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-fuchsia-700 to-fuchsia-900 px-6 py-7 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
              <Droplet className="w-6 h-6" fill="white" />
            </span>
            <div>
              <p className="font-bold text-lg leading-tight">Lumicure Laboratory</p>
              <p className="text-fuchsia-100 text-xs">NABL-Accredited Laboratory</p>
            </div>
          </div>
          <span className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
            report.status === 'ready'
              ? 'bg-emerald-500/20 text-emerald-50 border-emerald-400/40'
              : 'bg-amber-500/20 text-amber-50 border-amber-400/40'
          }`}>
            {report.status === 'ready' ? 'Report Ready' : 'In Process'}
          </span>
        </div>

        <div className="p-6 sm:p-8">
          {/* Patient info */}
          <div className="grid sm:grid-cols-2 gap-3 mb-6">
            <InfoTile icon={User} label="Patient" value={report.patient_name} />
            <InfoTile icon={Hash} label="Reference" value={report.reference} />
            <InfoTile icon={FileText} label="Test" value={report.test_name} />
            <InfoTile icon={Calendar} label="Report Date" value={formatDate(report.created_at)} />
            {appointment && (
              <InfoTile
                icon={Clock}
                label="Collection"
                value={`${appointment.collection_type === 'home' ? 'Home' : 'Lab'} · ${formatDate(appointment.appointment_date)} ${appointment.appointment_time}`}
              />
            )}
            {appointment && (
              <InfoTile icon={CheckCircle2} label="Amount Paid" value={formatINR(Number(appointment.total_price))} />
            )}
          </div>

          {/* Summary */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">Result Summary</h3>
            <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-800 leading-relaxed">
              {report.result_summary}
            </div>
          </div>

          {/* Parameters */}
          {params.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-slate-900 mb-2">Detailed Parameters</h3>
              <div className="overflow-x-auto rounded-xl border border-slate-100">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                      <th className="text-left px-4 py-3 font-medium">Parameter</th>
                      <th className="text-left px-4 py-3 font-medium">Result</th>
                      <th className="text-left px-4 py-3 font-medium">Reference</th>
                      <th className="text-center px-4 py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {params.map((p, i) => (
                      <tr key={i} className="border-t border-slate-100">
                        <td className="px-4 py-3 text-slate-700">{p.name}</td>
                        <td className="px-4 py-3 font-semibold text-slate-900">
                          {p.value} <span className="text-slate-400 font-normal">{p.unit}</span>
                        </td>
                        <td className="px-4 py-3 text-slate-500">{p.reference_range}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold border capitalize ${statusColor[p.status] ?? 'text-slate-600 bg-slate-50 border-slate-200'}`}>
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Download */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => downloadReportPDF(report, appointment)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-semibold text-sm transition-colors shadow-sm shadow-fuchsia-200"
            >
              <FileDown className="w-4 h-4" /> Download / Print Report
            </button>
            <button
              onClick={onReset}
              className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-sm transition-colors"
            >
              Look Up Another
            </button>
          </div>

          <p className="mt-4 text-xs text-slate-400 flex items-start gap-1.5">
            <Info className="w-3.5 h-3.5 mt-0.5 shrink-0" />
            Clicking download opens a print-ready view of your report. Use your browser's "Save as PDF" option to save a copy.
          </p>
        </div>
      </div>
    </div>
  );
}

function InfoTile({
  icon: Icon, label, value,
}: {
  icon: typeof User;
  label: string;
  value: string;
}) {
  return (
    <div className="px-4 py-3 rounded-xl bg-slate-50 border border-slate-100">
      <p className="text-xs text-slate-500 flex items-center gap-1.5 mb-1">
        <Icon className="w-3.5 h-3.5 text-slate-400" /> {label}
      </p>
      <p className="text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}
