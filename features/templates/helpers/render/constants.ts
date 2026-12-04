import type { RenderTemplate } from '@/features/templates/types/render';

// Same geometry as the server PDF (points).
export const MARGIN = 35;
export const HEADER_Y = 110;
export const TABLE_MIN_TOP = 180;
export const HEADER_ROW_H = 20;

export const PAPER = {
  A4: { width: 595.28, height: 841.89 },
  A5: { width: 419.53, height: 595.28 },
  Letter: { width: 612, height: 792 },
} as const;

export const TEXT_COLOR = '#1F2937';
export const BORDER_COLOR = '#e5e7eb';
export const FOOTER_BG = '#f9fafb';

// Same defaults as the Template entity, used for anything the saved template leaves empty.
export const DEFAULT_TEMPLATE: RenderTemplate = {
  paperSize: 'A4',
  orientation: 'Portrait',
  primaryColor: '#1AA3FF',
  accentColor: '#1AA3FF',
  invoiceNumberColor: '#1AA3FF',
  tableHeaderBgColor: '#1AA3FF',
  tableHeaderTextColor: '#ffffff',
  balanceDueTextColor: '#ffffff',
  invoiceLabel: 'INVOICE',
  billToLabel: 'Bill To',
  invoiceDateLabel: 'Invoice Date',
  dueDateLabel: 'Due Date',
  itemsLabel: 'Item & Description',
  quantityLabel: 'Qty',
  rateLabel: 'Rate',
  amountLabel: 'Amount',
  subtotalLabel: 'Sub Total',
  totalLabel: 'Total',
  notesLabel: 'Notes',
  previousDueLabel: 'Previous Remaining',
  balanceDueLabel: 'Balance Due',
  logoPosition: 'left',
  logoMarginTop: 0,
  showLogo: true,
  showTableHeader: true,
  showItemDescription: true,
  showInvoiceDate: true,
  showDueDate: true,
  showSubtotal: true,
  showPreviousDue: true,
  showNotes: true,
  showBankAccount: true,
  showFooter: true,
};
