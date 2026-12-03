import { receiptNotes } from '@/features/payments/utils/receiptNotes';
import { num } from '@/features/templates/utils/render/format';
import { renderPrint } from '@/features/templates/utils/render';
import type { PrintOptions, RenderDoc, RenderTemplate } from '@/features/templates/types/render';

const fixed = (n: unknown) => num(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** The template with the receipt wording and columns, as the web sends payment receipts. */
export const receiptTemplate = (template?: RenderTemplate | null): RenderTemplate => ({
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

/** A payment shaped like an invoice, so the same renderer prints the receipt. */
export const paymentToDocument = (payment: any): RenderDoc => {
  const received = num(payment.amountReceived ?? payment.amount);
  const customer = payment.customer || payment.customerId || {};
  return {
    invoiceNumber: payment.paymentNumber ? `#${payment.paymentNumber}` : 'N/A',
    invoiceDate: payment.paymentDate,
    formattedDueDate: payment.referenceNo || payment.reference || 'N/A',
    isReceipt: true,
    customer,
    customerDisplayName:
      payment.customerDisplayName || payment.customerName || customer.displayName || customer.companyName || 'Customer',
    customerAddress: payment.customerAddress || customer.address || '',
    organization: payment.organization,
    currency: payment.currency || 'PKR',
    subTotal: received,
    total: received,
    previousRemaining: 0,
    notes: receiptNotes(payment.notes, payment.bankCharges),
    items: [...(payment.appliedInvoices || [])].map((a: any) => ({
      invoiceNumber: a.invoice?.invoiceNumber || a.invoiceNumber || a.invoiceId || 'N/A',
      invoiceAmount: fixed(a.invoice?.total ?? a.invoiceAmount ?? a.totalAmount),
      paymentAmount: fixed(a.amount),
    })),
  };
};

export const renderReceipt = (payment: any, template?: RenderTemplate | null): PrintOptions =>
  renderPrint(paymentToDocument(payment), receiptTemplate(template));
