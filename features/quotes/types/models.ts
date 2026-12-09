import type { Template } from '@/features/templates/types/template/template';
export interface QuoteItem {
  id?: number;
  itemId?: number | string | null;
  name?: string;
  description?: string | null;
  quantity?: number | string;
  rate?: number | string;
  amount?: number | string;
  sortOrder?: number;
}

/** A quote from the API or a list row; most fields may be missing on a list row */
export interface Quote {
  id: number;
  quoteNumber?: string;
  quoteDate?: string;
  expiryDate?: string | null;
  currency?: string;
  referenceNumber?: string | null;
  customerId?: number | string;
  customer?: {
    id?: number;
    customerName?: string;
    companyName?: string;
    address?: string;
    currency?: string;
    contacts?: { firstName?: string; lastName?: string; email?: string; contact?: string }[];
  } | null;
  templateId?: number | string | { id?: number | string } | null;
  template?: Partial<Template> | null;
  items?: QuoteItem[];
  subTotal?: number | string;
  discountPercent?: number | string;
  discount?: number | string;
  tax?: number | string;
  convertedInvoice?: { id?: number; invoiceNumber?: string } | null;
  taxPercent?: number | string;
  shipping?: number | string;
  total?: number | string;
  notes?: string | null;
  terms?: string | null;
  status?: string;
  convertedInvoiceId?: number | null;
  projectId?: number | null;
}
