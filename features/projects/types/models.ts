import type { Task } from '@/features/projects/types/props';

export interface ProjectStats {
  loggedMinutes?: number;
  billableMinutes?: number;
  nonBillableMinutes?: number;
  unbilledTimeAmount?: number | string;
  invoicedTimeAmount?: number | string;
  expenseTotal?: number | string;
}

/** A project from the API or a list row; most fields may be missing on a list row */
export interface Project {
  id: number;
  projectNumber?: string;
  name?: string;
  description?: string | null;
  status?: string;
  billingMethod?: string;
  currency?: string;
  hourlyRate?: number | string | null;
  fixedAmount?: number | string | null;
  startDate?: string | null;
  endDate?: string | null;
  customerId?: number | string;
  createdAt?: string;
  customer?: { id?: number; customerName?: string; companyName?: string; currency?: string } | null;
  tasks?: Task[];
  stats?: ProjectStats;
}
