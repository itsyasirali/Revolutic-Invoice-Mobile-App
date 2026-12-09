import { DEFAULT_TEMPLATE, BORDER_COLOR, FOOTER_BG, PAPER, TEXT_COLOR } from '@/features/templates/helpers/render/constants';
import htmlToText from '@/features/templates/helpers/render/format/htmlToText';
import num from '@/features/templates/helpers/render/format/num';
import pickColor from '@/features/templates/helpers/render/format/pickColor';
import type { RenderBankRow, RenderContext, RenderDoc, RenderTemplate } from '@/features/templates/types/render';

/** Saved values win; null or missing ones fall back to the defaults. */
const withDefaults = (template?: RenderTemplate | null): RenderTemplate => {
  const clean = Object.fromEntries(
    Object.entries(template || {}).filter(([, v]) => v !== null && v !== undefined && v !== ''),
  );
  return { ...DEFAULT_TEMPLATE, ...clean };
};

/** The template's default bank account details (same rule as the server). */
const pickBank = (t: RenderTemplate): RenderBankRow[] => {
  if (t.showBankAccount === false) return [];
  const accounts = Array.isArray(t.bankAccounts) ? t.bankAccounts : [];
  const account = accounts.find((a) => a?.isDefault) ?? accounts[0];
  return (account?.details ?? [])
    .map((d) => ({ key: String(d?.key ?? ''), value: String(d?.value ?? '') }))
    .filter((d: RenderBankRow) => d.key.trim() || d.value.trim());
};

const buildContext = (doc: RenderDoc, template?: RenderTemplate | null): RenderContext => {
  const t = withDefaults(template);

  const size = PAPER[t.paperSize as keyof typeof PAPER] || PAPER.A4;
  const landscape = String(t.orientation).toLowerCase() === 'landscape';
  const paper = landscape ? { width: size.height, height: size.width } : size;

  // Template margins are in inches
  const points = (inches: unknown) => Math.round(Math.min(1.5, Math.max(0.2, num(inches) || 0.5)) * 72);
  const margins = {
    top: points(t.margins?.top),
    bottom: points(t.margins?.bottom),
    left: points(t.margins?.left),
    right: points(t.margins?.right),
  };

  const base = num(t.fontSize) || 10;
  const fonts = {
    base,
    heading: num(t.headingFontSize) || 20,
    label: num(t.labelFontSize) || 10,
    table: num(t.tableFontSize) || base || 9,
    subheading: num(t.subheadingFontSize) || 11,
    detailLabel: num(t.invoiceDetailLabelFontSize) || 10,
    detailValue: num(t.invoiceDetailValueFontSize) || 10,
    billToName: num(t.billToNameFontSize) || 10,
    billToAddress: num(t.billToAddressFontSize) || 10,
  };

  const colors = {
    primary: pickColor(t.primaryColor, '#1AA3FF'),
    accent: pickColor(t.accentColor, '#1AA3FF'),
    number: pickColor(t.invoiceNumberColor, '#1AA3FF'),
    tableHeaderBg: pickColor(t.tableHeaderBgColor, '#1AA3FF'),
    tableHeaderText: pickColor(t.tableHeaderTextColor, '#ffffff'),
    balanceText: pickColor(t.balanceDueTextColor, '#ffffff'),
    text: TEXT_COLOR,
    row: '#ffffff',
    border: BORDER_COLOR,
    footerBg: FOOTER_BG,
  };

  const currency = doc.currency ?? '';
  const money = (amount: unknown) => {
    const v = num(amount).toFixed(2);
    return currency ? `${v} ${currency}` : v;
  };

  const previousRemaining = num(doc.previousRemaining);
  const total = num(doc.total);
  const writeOff = (doc.writeOffs || []).reduce(
    (sum: number, w) => sum + (w?.reversedAt ? 0 : num(w?.amount)),
    0,
  );

  const docBankDetails = doc.bankDetails?.details;
  const bankRows: RenderBankRow[] = Array.isArray(docBankDetails)
    ? docBankDetails
        .map((d) => ({ key: String(d.key ?? ''), value: String(d.value ?? '') }))
        .filter((d) => d.key || d.value)
    : pickBank(t);

  const notesText = doc.notes ? htmlToText(String(doc.notes)) : '';

  return {
    doc,
    t,
    colors,
    fonts,
    paper,
    margins,
    contentWidth: paper.width - margins.left - margins.right,
    isReceipt: !!doc.isReceipt,
    money,
    previousRemaining,
    subTotal: num(doc.subTotal),
    shipping: num(doc.shipping),
    discountPercent: num(doc.discountPercent),
    taxPercent: num(doc.taxPercent),
    total,
    writeOff,
    balanceDue: total + previousRemaining - writeOff,
    notesText,
    bankRows,
    showBank: t.showBankAccount !== false && bankRows.length > 0,
    showNotes: !!notesText && t.showNotes !== false,
  };
};

export default buildContext;
