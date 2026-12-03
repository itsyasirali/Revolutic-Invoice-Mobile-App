export interface NotificationItem {
  id: string;
  kind: 'invoice' | 'payment';
  title: string;
  description: string;
  time: number;
  unread: boolean;
  /** The full record, passed to the details screen like the lists do. */
  raw: any;
}
