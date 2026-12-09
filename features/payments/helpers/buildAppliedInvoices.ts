import type { UnpaidInvoice } from '@/features/payments/types/payment/payment';

/** Invoices with an amount applied, as sent to the API */
const buildAppliedInvoices = (appliedAmounts: Record<string, number>, unpaidInvoices: UnpaidInvoice[]) =>
  Object.entries(appliedAmounts)
    .filter(([, amount]) => amount > 0)
    .map(([invoiceId, amount]) => {
      const invoice = unpaidInvoices.find((inv) => inv.id === Number(invoiceId));
      return {
        invoiceId: Number(invoiceId),
        amount: Number(amount),
        invoiceNumber: invoice?.invoiceNumber,
        invoiceAmount: invoice?.total,
      };
    });

export default buildAppliedInvoices;
