import refId from '@/features/invoices/helpers/refId';
import type { PaymentFormData } from '@/features/payments/types/payment/form';
import type { RawPaymentDoc } from '@/features/payments/types/payment/payment';

/** Starting form values: from an existing payment, or empty defaults */
const buildPaymentFormData = (initialPayment?: RawPaymentDoc): PaymentFormData => {
  if (initialPayment) {
    return {
      customerId: String(initialPayment.customer?.id ?? initialPayment.customerId ?? ''),
      customerName: initialPayment.customer?.customerName || initialPayment.customerName || '',
      customerEmail: initialPayment.customer?.email || initialPayment.customerEmail || '',
      paymentDate: initialPayment.paymentDate
        ? new Date(initialPayment.paymentDate).toISOString().split('T')[0]
        : new Date().toISOString().split('T')[0],
      paymentMethod: initialPayment.paymentMode || initialPayment.paymentMethod || 'Cash',
      reference: initialPayment.reference || initialPayment.referenceNo || '',
      amount: (initialPayment.amountReceived ?? initialPayment.amount ?? '').toString(),
      bankCharges: (initialPayment.bankCharges ?? '').toString(),
      currency: initialPayment.currency || 'USD',
      description: initialPayment.description || '',
      status: initialPayment.status || 'Pending',
      notes: initialPayment.notes || '',
      templateId: String(refId(initialPayment.templateId) ?? ''),
    };
  }
  return {
    customerId: '',
    customerName: '',
    customerEmail: '',
    paymentDate: new Date().toISOString().split('T')[0],
    paymentMethod: 'Cash',
    reference: '',
    amount: '',
    bankCharges: '',
    currency: 'USD',
    description: '',
    status: 'Pending',
    notes: '',
    templateId: '',
  };
};

export default buildPaymentFormData;
