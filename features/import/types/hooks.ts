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

export type ImportRow = Record<string, any>;
