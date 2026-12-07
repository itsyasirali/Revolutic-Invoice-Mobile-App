import type { InvoiceItem } from './invoice';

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
  initialData?: any;
  onCancel: () => void;
  onSaveSuccess?: (invoice?: any) => void;
}
