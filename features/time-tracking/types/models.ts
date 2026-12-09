/** A time entry from the API or a list row; most fields may be missing on a list row */
export interface TimeEntry {
  id: number;
  entryNumber?: string;
  date?: string;
  description?: string | null;
  status?: string;
  startTime?: string;
  endTime?: string;
  duration?: number | string;
  hourlyRate?: number | string;
  amount?: number | string;
  billable?: boolean;
  invoiced?: boolean;
  project?: string;
  projectId?: number | null;
  taskId?: number | null;
  task?: { name?: string } | null;
  customer?: { id?: number; customerName?: string; companyName?: string; currency?: string } | null;
  invoice?: { id?: number; invoiceNumber?: string } | null;
  runningSince?: string | null;
  accumulatedMs?: number;
}
