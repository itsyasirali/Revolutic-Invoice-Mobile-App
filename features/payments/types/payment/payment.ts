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
