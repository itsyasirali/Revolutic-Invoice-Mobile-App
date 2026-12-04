export type StatementRange =
  | 'all' | 'today' | 'thisWeek' | 'thisMonth' | 'thisQuarter' | 'thisYear'
  | 'yesterday' | 'prevWeek' | 'prevMonth' | 'prevQuarter' | 'prevYear'
  | '1m' | '3m' | '6m' | '1y' | 'custom';

export interface StatementRow {
  id: string;
  time: number;
  date: string;
  type: 'Invoice' | 'Payment' | 'Opening Balance';
  reference: string;
  debit: number;
  credit: number;
  balance: number;
}

export interface StatementTotals {
  invoiced: number;
  paid: number;
  balance: number;
}
