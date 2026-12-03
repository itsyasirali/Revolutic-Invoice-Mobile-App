import { HEADER_ROW_H, HEADER_Y, MARGIN, TABLE_MIN_TOP } from '@/features/templates/utils/render/constants';
import { esc, shortDate } from '@/features/templates/utils/render/format';
import type { RenderContext } from '@/features/templates/types/render';

const titleHtml = ({ t, doc, colors, fonts }: RenderContext): string => {
  const label = t.invoiceLabel ?? '';
  const number = doc.invoiceNumber;
  return [
    label
      ? `<div class="abs" style="top:35pt;right:${MARGIN}pt;width:160pt;text-align:right;font-size:${fonts.heading}pt;font-weight:600;color:${colors.primary};white-space:nowrap">${esc(label)}</div>`
      : '',
    number
      ? `<div class="abs" style="top:${60 + (fonts.heading - 20)}pt;right:${MARGIN}pt;width:160pt;text-align:right;font-size:${fonts.subheading}pt;font-weight:bold;color:${colors.number};white-space:nowrap">${esc(number)}</div>`
      : '',
  ].join('');
};

const billToHtml = ({ t, doc, isReceipt, colors, fonts }: RenderContext): string => {
  const customer = doc.customer || {};
  const name = doc.customerDisplayName || customer.displayName || customer.companyName || customer.firstName || '';
  const address = doc.customerAddress || customer.address || '';
  return [
    t.billToLabel
      ? `<div class="abs" style="top:${HEADER_Y}pt;left:${MARGIN}pt;font-size:${fonts.label}pt;font-weight:bold;color:${colors.text}">${esc(t.billToLabel)}</div>`
      : '',
    name
      ? `<div class="abs" style="top:${HEADER_Y + 18}pt;left:${MARGIN}pt;font-size:${fonts.billToName}pt;font-weight:${isReceipt ? 'bold' : 'normal'};color:${colors.text}">${esc(name)}</div>`
      : '',
    address
      ? `<div class="abs" style="top:${HEADER_Y + 36}pt;left:${MARGIN}pt;width:250pt;font-size:${fonts.billToAddress}pt;color:${colors.text}">${esc(address)}</div>`
      : '',
  ].join('');
};

const row = (label: string, value: string, { fonts, colors }: RenderContext): string =>
  `<div class="detail-row" style="height:${HEADER_ROW_H}pt"><span style="font-size:${fonts.detailLabel}pt;color:${colors.text}">${label ? `${esc(label)} :` : ''}</span><span style="font-size:${fonts.detailValue}pt;font-weight:bold;color:${colors.text}">${esc(value)}</span></div>`;

/** Absolutely positioned header: logo, title, bill-to and the date rows. */
export const headerHtml = (ctx: RenderContext): string => {
  const { t, doc } = ctx;
  const rows: string[] = [];
  if (t.showInvoiceDate !== false) rows.push(row(t.invoiceDateLabel ?? '', shortDate(doc.invoiceDate), ctx));
  if (t.showDueDate !== false) {
    const due = doc.formattedDueDate ?? shortDate(doc.dueDate);
    rows.push(row(t.dueDateLabel ?? '', due, ctx));
  }
  const details = `<div class="abs" style="top:${HEADER_Y}pt;left:330pt;width:230pt">${rows.join('')}</div>`;
  return titleHtml(ctx) + billToHtml(ctx) + details;
};

/** Where the items table starts (below the detail rows). */
export const tableTop = ({ t }: RenderContext): number => {
  const currentY = HEADER_Y + (t.showInvoiceDate !== false ? HEADER_ROW_H : 0);
  return Math.max(TABLE_MIN_TOP, currentY + 25);
};
