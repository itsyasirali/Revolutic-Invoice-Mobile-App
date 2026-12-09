import receiptNotes from '@/features/payments/helpers/receiptNotes';
import num from '@/features/templates/helpers/render/format/num';
import type { PrintOptions, RenderDoc, RenderTemplate } from '@/features/templates/types/render';
import type { RawPaymentDoc } from '@/features/payments/types/payment/payment';

const fixed = (n: unknown) => num(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** A payment shaped like an invoice, so the same renderer prints the receipt. */
const paymentToDocument = (payment: RawPaymentDoc): RenderDoc => {
  const received = num(payment.amountReceived ?? payment.amount);
  const customer = payment.customer || {};
  return {
    invoiceNumber: payment.paymentNumber ? `#${payment.paymentNumber}` : 'N/A',
    invoiceDate: payment.paymentDate,
    formattedDueDate: payment.referenceNo || payment.reference || 'N/A',
    isReceipt: true,
    customer,
    customerName:
      payment.customerName || customer.customerName || customer.companyName || 'Customer',
    customerAddress: payment.customerAddress || customer.address || '',
    organization: payment.organization,
    currency: payment.currency || 'PKR',
    subTotal: received,
    total: received,
    previousRemaining: 0,
    notes: receiptNotes(payment.notes, payment.bankCharges),
    items: [...(payment.appliedInvoices || [])].map((a) => ({
      invoiceNumber: String(a.invoice?.invoiceNumber || a.invoiceNumber || a.invoiceId || 'N/A'),
      invoiceAmount: fixed(a.invoice?.total ?? a.invoiceAmount ?? a.totalAmount),
      paymentAmount: fixed(a.amount),
    })),
  };
};

export default paymentToDocument;
