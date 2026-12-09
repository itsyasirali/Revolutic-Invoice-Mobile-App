import type { Template } from '@/features/templates/types/template/template';
export interface Payment {
  id: string;
  userId?: string;
  customerId: string;
  invoiceId?: string;
  amount: number;
  amountReceived?: number;
  currency: string;
  paymentMethod: 'Cash' | 'Bank Transfer' | 'Credit Card' | 'Check' | 'Other';
  paymentMode?: string;
  paymentDate: string;
  reference?: string;
  description?: string;
  status: 'Pending' | 'Completed' | 'Failed' | 'Cancelled';
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
  customer?: {
    id: string;
    customerName?: string;
    companyName?: string;
    firstName?: string;
    lastName?: string;
  };
}

export interface InvoiceDetail {
  id: string;
  number: string;
  total: number;
  received: number;
  remaining: number;
  status: string;
  dueDate?: string;
  currency?: string;
}

export interface CustomerOption {
  id: string;
  customerName: string;
  email?: string;
  companyName?: string;
  currency?: string;
}

/** A template saved on a payment; the styles may sit in `design` or `config` */
export type PaymentTemplateRef = Partial<Template> & { design?: Partial<Template>; config?: Partial<Template> };

/** An invoice a payment can still be applied to */
export interface UnpaidInvoice {
  id: number;
  invoiceNumber: string;
  dueDate: string;
  total: number;
  remaining: number;
  status?: string;
}

type RawPaymentCustomer = {
  id?: string | number;
  customerName?: string;
  companyName?: string;
  firstName?: string;
  email?: string;
  address?: string;
  contacts?: { email?: string }[];
};

export interface RawAppliedInvoice {
  invoiceId?: string | number;
  amount?: number | string;
  invoiceNumber?: string;
  invoiceAmount?: number | string;
  totalAmount?: number | string;
  invoice?: { id?: number | string; invoiceNumber?: string; total?: number | string };
}

/** A payment record from the API, a list row or an unsaved preview; every field may be missing */
export interface RawPaymentDoc {
  id?: string | number;
  paymentNumber?: number;
  paymentDate?: string;
  referenceNo?: string;
  reference?: string;
  customerId?: string | number | null;
  customerName?: string;
  customerEmail?: string;
  customerAddress?: string;
  organization?: { name?: string; logoUrl?: string } | null;
  customer?: RawPaymentCustomer | null;
  paymentMode?: string;
  paymentMethod?: string;
  amountReceived?: number | string;
  amount?: number | string;
  bankCharges?: number | string;
  currency?: string;
  status?: string;
  description?: string;
  notes?: string;
  templateId?: string | number | PaymentTemplateRef | null;
  appliedInvoices?: RawAppliedInvoice[];
  createdAt?: string;
  updatedAt?: string;
}
