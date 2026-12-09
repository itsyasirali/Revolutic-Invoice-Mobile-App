import type { RawInvoiceDoc } from '@/features/invoices/types/invoice/invoice';
import type { RawPaymentDoc } from '@/features/payments/types/payment/payment';
export interface NotificationItem {
  id: string;
  kind: 'invoice' | 'payment';
  title: string;
  description: string;
  time: number;
  unread: boolean;
  /** The full record, passed to the details screen like the lists do. */
  raw: RawInvoiceDoc | RawPaymentDoc;
}
