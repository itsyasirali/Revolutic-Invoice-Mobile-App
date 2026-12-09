import type { PaymentFormData } from '@/features/payments/types/payment/form';
import type { Customer } from '@/features/customers/types/customer';
import type buildAppliedInvoices from '@/features/payments/helpers/buildAppliedInvoices';

interface Input {
  paymentData: PaymentFormData;
  selectedCustomerData: Customer | null;
  selectedTemplate: { raw?: unknown } | undefined;
  appliedInvoicesPayload: ReturnType<typeof buildAppliedInvoices>;
}

/** Unsaved payment shaped like an API record, for the preview screen */
const buildPaymentPreview = ({
  paymentData,
  selectedCustomerData,
  selectedTemplate,
  appliedInvoicesPayload,
}: Input) => ({
  paymentDate: paymentData.paymentDate,
  reference: paymentData.reference,
  customerId: paymentData.customerId,
  customerName: paymentData.customerName,
  customerEmail: paymentData.customerEmail,
  paymentMode: paymentData.paymentMethod,
  amountReceived: Number(paymentData.amount || 0),
  bankCharges: Number(paymentData.bankCharges || 0),
  currency: paymentData.currency,
  status: 'Pending', // Default for preview
  notes: paymentData.notes,
  description: paymentData.description,
  templateId: selectedTemplate?.raw || selectedTemplate || paymentData.templateId, // Pass full raw object
  appliedInvoices: appliedInvoicesPayload,
  // Pass customer object for context if needed
  customer: selectedCustomerData || {
    id: paymentData.customerId,
    customerName: paymentData.customerName,
    email: paymentData.customerEmail,
  },
  amount: Number(paymentData.amount || 0), // Ensure amount is present for consistency
});

export default buildPaymentPreview;
