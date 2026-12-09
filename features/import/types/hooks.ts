export type ImportKind =
  | 'contacts'
  | 'items'
  | 'projects'
  | 'expenses'
  | 'quotes'
  | 'invoices'
  | 'payments'
  | 'timesheets';

export type RowStatus = 'new' | 'exists' | 'error';

export interface ImportIssue {
  entity: string;
  index: number;
  message: string;
}

type RowValue = string | number | undefined;

/** A draft row from the import preview; only the fields the summary shows are listed */
export interface ImportRow {
  customerName?: RowValue;
  name?: RowValue;
  invoiceNumber?: RowValue;
  quoteNumber?: RowValue;
  paymentNumber?: RowValue;
  projectName?: RowValue;
  vendor?: RowValue;
  description?: RowValue;
  email?: RowValue;
  invoiceDate?: RowValue;
  quoteDate?: RowValue;
  paymentDate?: RowValue;
  expenseDate?: RowValue;
  date?: RowValue;
  startTime?: RowValue;
  endTime?: RowValue;
  total?: RowValue;
  amount?: RowValue;
  sellingPrice?: RowValue;
}
