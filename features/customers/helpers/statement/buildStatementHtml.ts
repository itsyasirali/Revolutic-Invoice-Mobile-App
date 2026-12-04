import type { StatementRow, StatementTotals } from '@/features/customers/types/statement';

const money = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

interface StatementHtmlArgs {
  customerName: string;
  customerId: string;
  address: string;
  currency: string;
  periodLabel: string;
  rows: StatementRow[];
  totals: StatementTotals;
}

/** Statement of account as one HTML page (same layout as the web PDF). */
const buildStatementHtml = ({ customerName, customerId, address, currency, periodLabel, rows, totals }: StatementHtmlArgs): string => {
  const cell = 'padding:6px;border-bottom:1px solid #e2e8f0';
  const body = rows
    .map(
      (r) => `<tr>
        <td style="${cell}">${esc(r.date)}</td><td style="${cell}">${r.type}</td><td style="${cell}">${esc(r.reference)}</td>
        <td style="${cell};text-align:right">${r.debit ? money(r.debit) : ''}</td>
        <td style="${cell};text-align:right">${r.credit ? money(r.credit) : ''}</td>
        <td style="${cell};text-align:right">${money(r.balance)}</td></tr>`
    )
    .join('');
  return `<!DOCTYPE html><html><head><meta charset="utf-8" /><meta name="viewport" content="width=700" /></head>
<body style="font-family:Arial,sans-serif;font-size:12px;color:#111;padding:24px">
  <h1 style="margin:0 0 4px;font-size:22px">Statement of Account</h1>
  <div style="color:#555;margin-bottom:16px">Period: ${esc(periodLabel)} (generated ${new Date().toLocaleDateString('en-GB')})</div>
  <div style="font-weight:bold;font-size:14px">${esc(customerName)}</div>
  <div style="color:#555">${esc(customerId)}</div>
  <div style="color:#555;margin-bottom:16px;white-space:pre-line">${esc(address)}</div>
  <table style="width:100%;border-collapse:collapse">
    <thead><tr style="background:#f1f5f9;text-align:left">
      <th style="padding:6px">Date</th><th>Type</th><th>Reference</th>
      <th style="text-align:right">Invoiced</th><th style="text-align:right">Paid</th><th style="text-align:right">Balance</th></tr></thead>
    <tbody>${body || '<tr><td colspan="6" style="padding:12px;text-align:center">No transactions</td></tr>'}</tbody>
  </table>
  <div style="margin-top:16px;text-align:right;line-height:1.7">
    <div>Total Invoiced: ${esc(currency)} ${money(totals.invoiced)}</div>
    <div>Total Paid: ${esc(currency)} ${money(totals.paid)}</div>
    <div style="font-weight:bold;font-size:14px">Balance Due: ${esc(currency)} ${money(totals.balance)}</div>
  </div>
</body></html>`;
};

export default buildStatementHtml;
