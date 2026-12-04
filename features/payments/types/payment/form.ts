export interface PaymentFormData {
  customerId: string;
  customerName?: string;
  customerEmail?: string;
  invoiceId?: string;
  amount: string;
  bankCharges?: string | number;
  currency: string;
  paymentMethod: string;
  paymentDate: string;
  reference: string;
  description: string;
  status: string;
  templateId?: string;
  notes: string;
}

export interface CreatePaymentPayload {
  paymentDate: string;
  paymentNumber?: number;
  referenceNo?: string;
  customerId: string;
  customerDisplayName: string;
  customerEmail?: string;
  paymentMode: string;
  amountReceived: number;
  bankCharges?: number;
  tdsApplied?: boolean;
  currency: string;
  appliedInvoices?: {
    invoiceId: string;
    amount: number;
  }[];
  status?: string;
}
