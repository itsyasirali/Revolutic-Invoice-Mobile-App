import type { PrintOptions, RenderDoc, RenderTemplate } from '@/features/templates/types/render';

/** The template with the receipt wording and columns, as the web sends payment receipts. */
const receiptTemplate = (template?: RenderTemplate | null): RenderTemplate => ({
  ...(template || {}),
  invoiceLabel: 'PAYMENT',
  invoiceDateLabel: 'Payment Date',
  termsLabel: 'Payment Mode',
  dueDateLabel: 'Reference#',
  subtotalLabel: 'Amount Received',
  balanceDueLabel: 'Total',
  showTotal: false,
  showPreviousDue: false,
  tableColumnSettings: [
    { key: 'invoiceNumber', label: 'Invoice Number', width: 200, align: 'left', enabled: true },
    { key: 'invoiceAmount', label: 'Invoice Amount', width: 150, align: 'right', enabled: true },
    { key: 'paymentAmount', label: 'Payment Amount', width: 150, align: 'right', enabled: true },
  ],
});

export default receiptTemplate;
