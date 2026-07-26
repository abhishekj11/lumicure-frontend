import type { Report, Appointment } from '@/lib/supabase';
import { formatDate, formatINR } from '@/lib/format';

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const STATUS_COLOR: Record<string, string> = {
  normal: '#16a34a',
  low: '#d97706',
  high: '#dc2626',
};

export function buildReportHTML(report: Report, appointment?: Appointment | null): string {
  const params = report.parameters ?? [];
  const rows = params
    .map(
      (p) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #eef0f4;">${esc(p.name)}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #eef0f4;font-weight:600;">${esc(p.value)} ${esc(p.unit)}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #eef0f4;color:#64748b;">${esc(p.reference_range)}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #eef0f4;text-align:center;">
          <span style="display:inline-block;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:600;color:#fff;background:${STATUS_COLOR[p.status] ?? '#64748b'};text-transform:capitalize;">${esc(p.status)}</span>
        </td>
      </tr>`
    )
    .join('');

  const apptRow = appointment
    ? `
      <div style="display:flex;gap:32px;flex-wrap:wrap;margin-top:8px;font-size:13px;color:#475569;">
        <span><strong>Collection:</strong> ${appointment.collection_type === 'home' ? 'Home Collection' : 'In-Lab Visit'}</span>
        <span><strong>Date:</strong> ${formatDate(appointment.appointment_date)} at ${esc(appointment.appointment_time)}</span>
        <span><strong>Amount Paid:</strong> ${formatINR(Number(appointment.total_price))}</span>
      </div>`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Lab Report — ${esc(report.reference)}</title>
<style>
  * { box-sizing: border-box; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a; margin: 0; padding: 40px; background: #f8fafc; }
  .sheet { max-width: 800px; margin: 0 auto; background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 40px rgba(2,6,23,0.08); }
  .header { background: linear-gradient(135deg,#be123c,#9f1239); color: #fff; padding: 28px 32px; display:flex; justify-content:space-between; align-items:center; }
  .brand { display:flex; align-items:center; gap:12px; font-size:20px; font-weight:700; letter-spacing:-0.01em; }
  .brand .dot { width:34px; height:34px; border-radius:10px; background:rgba(255,255,255,0.18); display:flex; align-items:center; justify-content:center; font-size:18px; }
  .ref { text-align:right; font-size:12px; opacity:0.9; }
  .ref strong { font-size:16px; display:block; letter-spacing:0.04em; }
  .body { padding: 28px 32px; }
  .patient { display:flex; gap:32px; flex-wrap:wrap; padding:18px; background:#f8fafc; border:1px solid #eef0f4; border-radius:12px; margin-bottom:24px; }
  .patient div { font-size:13px; color:#475569; }
  .patient strong { display:block; color:#0f172a; font-size:15px; margin-bottom:2px; }
  h2 { font-size:15px; margin:0 0 12px; color:#0f172a; }
  .summary { padding:16px 18px; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:12px; font-size:14px; color:#166534; line-height:1.6; margin-bottom:24px; }
  table { width:100%; border-collapse:collapse; font-size:13px; }
  th { text-align:left; padding:10px 12px; background:#f8fafc; color:#475569; font-size:11px; text-transform:uppercase; letter-spacing:0.05em; border-bottom:2px solid #e2e8f0; }
  .footer { padding:20px 32px; border-top:1px solid #eef0f4; font-size:11px; color:#94a3b8; display:flex; justify-content:space-between; }
  .stamp { margin-top:24px; text-align:right; }
  .stamp span { display:inline-block; padding:8px 18px; border:2px solid #16a34a; color:#16a34a; border-radius:8px; font-weight:700; font-size:12px; letter-spacing:0.08em; transform:rotate(-4deg); }
</style>
</head>
<body>
  <div class="sheet">
    <div class="header">
      <div class="brand"><div class="dot">🩸</div> Lumicure Laboratory</div>
      <div class="ref">Report Reference<strong>${esc(report.reference)}</strong></div>
    </div>
    <div class="body">
      <div class="patient">
        <div><strong>Patient Name</strong>${esc(report.patient_name)}</div>
        <div><strong>Test</strong>${esc(report.test_name)}</div>
        <div><strong>Report Date</strong>${formatDate(report.created_at)}</div>
        <div><strong>Status</strong>${esc(report.status)}</div>
      </div>
      ${apptRow}
      <h2>Result Summary</h2>
      <div class="summary">${esc(report.result_summary)}</div>
      <h2>Detailed Parameters</h2>
      <table>
        <thead>
          <tr>
            <th>Parameter</th><th>Result</th><th>Reference Range</th><th style="text-align:center;">Status</th>
          </tr>
        </thead>
        <tbody>${rows || '<tr><td colspan="4" style="padding:16px;color:#94a3b8;text-align:center;">No detailed parameters available.</td></tr>'}</tbody>
      </table>
      <div class="stamp"><span>VERIFIED</span></div>
    </div>
    <div class="footer">
      <span>Lumicure Laboratory · NABL Accredited Lab</span>
      <span>Generated on ${formatDate(new Date().toISOString())}</span>
    </div>
  </div>
</body>
</html>`;
}

function openPrintWindow(html: string) {
  const w = window.open('', '_blank');
  if (!w) {
    alert('Please allow pop-ups to download your report.');
    return;
  }
  w.document.open();
  w.document.write(html);
  w.document.close();
  setTimeout(() => {
    w.focus();
    w.print();
  }, 400);
}

export function downloadReportPDF(report: Report, appointment?: Appointment | null) {
  const html = buildReportHTML(report, appointment);
  openPrintWindow(html);
}
