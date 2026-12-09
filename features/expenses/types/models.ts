/** An expense from the API or a list row; most fields may be missing on a list row */
export interface Expense {
  id: number;
  expenseNumber?: string;
  expenseDate?: string;
  description?: string | null;
  status?: string;
  currency?: string;
  amount?: number | string;
  total?: number | string;
  tax?: number | string;
  taxPercent?: number | string;
  billable?: boolean;
  invoiced?: boolean;
  attachment?: string | null;
  customerId?: number | string;
  customer?: { id?: number; customerName?: string; companyName?: string; currency?: string } | null;
  category?: { id?: number; name?: string } | null;
  projectId?: number | null;
  projectRef?: { name?: string } | null;
  invoice?: { id?: number; invoiceNumber?: string } | null;
}
