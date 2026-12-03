import type { InvoiceDisplayItem } from '@/features/dashboard/types/hooks';
import type { PeriodType, PeriodSummary } from '@/features/dashboard/types/hooks';

export interface DashboardHeaderProps {
  userName?: string;
}

export interface QuickActionsProps {
  onCreateInvoice?: () => void;
  onAddCustomer?: () => void;
  onAddItem?: () => void;
  onRecordPayment?: () => void;
}

export interface RecentInvoicesListProps {
  invoices?: InvoiceDisplayItem[];
  loading?: boolean;
}

export interface RevenueHeroCardProps {
  userName?: string;
  userAvatar?: string;
  companyName?: string;
  periodData?: Record<PeriodType, PeriodSummary>;
  unreadCount?: number;
}
