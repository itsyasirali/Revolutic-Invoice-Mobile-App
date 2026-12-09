import type { InvoiceItem, RawInvoiceDoc } from './invoice';

/** One editable line of the invoice form */
export interface InvoiceFormLine {
  id: number;
  itemId: string | number;
  title: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
  unit: string;
  sourceKey?: string;
}

export interface InvoiceFormData {
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  invoiceNumber: string;
  invoiceDate: string;
  terms: string;
  dueDate: string;
  items: InvoiceItem[];
  currency: string;
  notes: string;
  subTotal: number;
  total: number;
  templateId?: string;
  recipients?: string[];
  discountPercent?: number;
  taxPercent?: number;
}

export interface InvoiceFormProps {
  initialData?: RawInvoiceDoc;
  /** Endpoint of the quote or expense being converted; saving goes there. */
  sourceUrl?: string;
  /** Extra body for that endpoint (e.g. the expense ids). */
  sourceBody?: object;
  onCancel: () => void;
  onSaveSuccess?: (invoice?: RawInvoiceDoc) => void;
}
