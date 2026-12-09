export interface InvoiceItem {
  id?: number; // UI only
  itemId?: string;
  title: string;
  name?: string; // Payload alias for title if needed, or UI display
  description?: string;
  quantity: number;
  rate: number;
  amount: number;
  unit?: string;
}

export interface PaymentDetails {
  bankName: string;
  accountNumber: string;
  routingNumber: string;
}

export interface InvoiceCustomer {
  id: string;
  customerName?: string;
  companyName?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  address?: string;
  receivables?: number;
  currency?: string;
  contacts?: Array<{
    firstName?: string;
    lastName?: string;
    email?: string;
    contact?: string;
  }>;
}

export interface InvoiceItemData {
  id: string;
  name: string;
  unit?: string;
  sellingPrice?: number;
  description?: string;
  status?: string;
}

export interface Invoice {
  id: string;
  userId?: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  customerId: string | InvoiceCustomer;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  customerAddress?: string;
  items: InvoiceItem[];
  subTotal: number;
  total: number;
  // discountPercent removed as per DB schema, but now re-added
  discountPercent?: number;
  taxPercent?: number;
  received?: number;
  remaining?: number;
  previousRemaining?: number;
  currency: string;
  status: 'Draft' | 'Sent' | 'Paid' | 'Overdue' | 'Cancelled' | 'Partially Paid';
  notes?: string;
  templateId?: string;
  recipients?: string[];
  sentAt?: string;
  paidAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface EmailTemplate {
  subject: string;
  body: string;
  attachments?: string[];
}

export interface UIInvoiceListItem {
  id: string; // Database ID
  invoiceNumber: string;
  customerName: string;
  date: string;
  dueDate: string;
  amount: number;
  currency: string;
  status: string;
  raw: RawInvoiceDoc;
}

type RawCustomerRef = {
  id?: number | string;
  customerName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  address?: string;
  contacts?: { firstName?: string; lastName?: string; email?: string; contact?: string }[];
};

export interface RawInvoiceLine {
  id?: number;
  itemId?: number | string | { id?: number | string; name?: string; unit?: string } | null;
  title?: string;
  name?: string;
  description?: string;
  quantity?: number | string;
  rate?: number | string;
  amount?: number | string;
  unit?: string;
  sourceKey?: string;
}

export interface InvoiceWriteOff {
  id?: number;
  amount?: number | string;
  reason?: string | null;
  reversedAt?: string | null;
}

/** An invoice-like record from the API, a list row or a draft; every field may be missing */
export interface RawInvoiceDoc {
  id?: number | string;
  invoiceNumber?: string;
  invoiceLabel?: string;
  invoiceDate?: string;
  dueDate?: string;
  terms?: string;
  status?: string;
  currency?: string;
  total?: number | string;
  received?: number | string;
  paidAmount?: number | string;
  remaining?: number | string;
  previousRemaining?: number | string;
  subTotal?: number | string;
  shipping?: number | string;
  discountPercent?: number | string;
  taxPercent?: number | string;
  notes?: string;
  recipients?: string[];
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  customerAddress?: string;
  customerId?: number | string | RawCustomerRef | null;
  customer?: RawCustomerRef | null;
  templateId?: number | string | { id?: number | string } | null;
  template?: { id?: number | string; raw?: unknown } | null;
  items?: RawInvoiceLine[];
  writeOffs?: InvoiceWriteOff[];
  documents?: string[];
  createdAt?: string;
  updatedAt?: string;
  sentAt?: string;
  paidAt?: string;
}
