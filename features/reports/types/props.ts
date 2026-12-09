export interface Bar {
  key: string;
  name: string;
  color: string;
}

export interface MonthChartProps {
  months: ReportMonth[];
  bars: Bar[];
  currency: string;
  hideLegend?: boolean;
}

export type ReportMonth = Record<string, string | number | undefined>;

/** The report payload from the API */
export interface ReportData {
  currency?: string;
  rangeLabel?: string;
  summary: {
    invoiced: number;
    received: number;
    expenses: number;
    outstanding: number;
    overdue: number;
    netProfit: number;
    invoiceCount: number;
    paidCount: number;
  };
  months: ReportMonth[];
  customers: { name: string; invoices: number; received: number; invoiced: number }[];
  aging: { label: string; amount: number; count: number }[];
  overdueInvoices: { id: number; invoiceNumber: string; customerName: string; dueDate: string; daysOverdue: number; amount: number }[];
  expenseCategories: { name: string; count: number; amount: number }[];
  time: {
    totalHours: number;
    billableHours: number;
    unbilledAmount: number;
    byProject: { name: string; hours: number; billableHours: number; amount: number }[];
  };
}

export type ReportsState = ReturnType<typeof import('@/features/reports/hooks/useReportsScreen').default>;

export interface ReportsTabProps {
  report: ReportsState;
  data: ReportData;
}
