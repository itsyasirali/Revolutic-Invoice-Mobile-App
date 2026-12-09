import type { RawInvoiceDoc } from '@/features/invoices/types/invoice/invoice';
export type RevenuePoint = {
  month: string;
  income: number;
  expenses: number;
};

export interface SalesSegment {
  label: string;
  amount: number;
  percentage: number;
  color: string;
}

export interface DashboardCharts {
  revenueOverview: RevenuePoint[];
  revenueOverviewWeekly: RevenuePoint[];
  salesOverview: {
    totalSales: number;
    currency: string;
    segments: { paid: SalesSegment; partial: SalesSegment; unpaid: SalesSegment };
  };
}

export type QuickActionModalType = 'customer' | 'item' | 'invoice' | 'payment' | null;

export interface QuickActionsOptions {
  onCreateInvoice?: () => void;
  onAddCustomer?: () => void;
  onAddItem?: () => void;
  onRecordPayment?: () => void;
}

export interface InvoiceDisplayItem {
  id: string;
  invoiceNumber: string;
  customer: string;
  amount: string;
  status: string;
  date: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder?: string;
  raw?: RawInvoiceDoc;
}

export type PeriodType = 'week' | 'month' | 'year';

export interface PeriodSummary {
  amount: number;
  growth: string;
  comparison: string;
  labels: string[];
  points: number[];
}
