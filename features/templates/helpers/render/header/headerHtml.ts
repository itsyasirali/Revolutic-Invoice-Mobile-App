import { HEADER_ROW_H, HEADER_Y } from '@/features/templates/helpers/render/constants';
import esc from '@/features/templates/helpers/render/format/esc';
import shortDate from '@/features/templates/helpers/render/format/shortDate';
import type { RenderContext } from '@/features/templates/types/render';

const titleHtml = ({ t, doc, colors, fonts, margins }: RenderContext): string => {
  const offset = margins.top - 35;
  const label = t.invoiceLabel ?? '';
  const number = doc.invoiceNumber;
  return [
    label
      ? `<div class="abs" style="top:${35 + offset}pt;right:${margins.right}pt;width:160pt;text-align:right;font-size:${fonts.heading}pt;font-weight:600;color:${colors.primary};white-space:nowrap">${esc(label)}</div>`
      : '',
    number
      ? `<div class="abs" style="top:${60 + (fonts.heading - 20) + offset}pt;right:${margins.right}pt;width:160pt;text-align:right;font-size:${fonts.subheading}pt;font-weight:bold;color:${colors.number};white-space:nowrap">${esc(number)}</div>`
      : '',
  ].join('');
};

const billToHtml = ({ t, doc, isReceipt, colors, fonts, margins, contentWidth }: RenderContext): string => {
  const top = HEADER_Y + margins.top - 35;
  const customer = doc.customer || {};
  const name = doc.customerName || customer.customerName || customer.companyName || customer.firstName || '';
  const address = String(doc.customerAddress || customer.address || '')
    .split(/[\r\n]+/)
    .map((part) => part.trim().replace(/,+$/, ''))
    .filter(Boolean)
    .join(', ');
  return [
    t.billToLabel
      ? `<div class="abs" style="top:${top}pt;left:${margins.left}pt;font-size:${fonts.label}pt;font-weight:bold;color:${colors.text}">${esc(t.billToLabel)}</div>`
      : '',
    name
      ? `<div class="abs" style="top:${top + 18}pt;left:${margins.left}pt;font-size:${fonts.billToName}pt;font-weight:${isReceipt ? 'bold' : 'normal'};color:${colors.text}">${esc(name)}</div>`
      : '',
    address
      ? `<div class="abs" style="top:${top + 36}pt;left:${margins.left}pt;width:${Math.min(250, contentWidth - 240)}pt;font-size:${fonts.billToAddress}pt;color:${colors.text}">${esc(address)}</div>`
      : '',
  ].join('');
};

const row = (label: string, value: string, { fonts, colors }: RenderContext): string =>
  `<div class="detail-row" style="height:${HEADER_ROW_H}pt"><span style="font-size:${fonts.detailLabel}pt;color:${colors.text}">${label ? `${esc(label)} :` : ''}</span><span style="font-size:${fonts.detailValue}pt;font-weight:bold;color:${colors.text}">${esc(value)}</span></div>`;

/** Absolutely positioned header: logo, title, bill-to and the date rows. */
const headerHtml = (ctx: RenderContext): string => {
  const { t, doc } = ctx;
  const rows: string[] = [];
  if (t.showInvoiceDate !== false) rows.push(row(t.invoiceDateLabel ?? '', shortDate(doc.invoiceDate), ctx));
  if (t.showDueDate !== false) {
    const due = doc.formattedDueDate ?? shortDate(doc.dueDate);
    rows.push(row(t.dueDateLabel ?? '', due, ctx));
  }
  const details = `<div class="abs" style="top:${HEADER_Y + ctx.margins.top - 35}pt;right:${ctx.margins.right}pt;width:230pt">${rows.join('')}</div>`;
  return titleHtml(ctx) + billToHtml(ctx) + details;
};

export default headerHtml;
