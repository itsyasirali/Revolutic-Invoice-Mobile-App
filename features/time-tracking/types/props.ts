import type { TimeEntry } from '@/features/time-tracking/types/models';
export interface TimeEntryFormProps {
  entry?: TimeEntry | null;
  /** Prefill when a task timer is stopped. */
  preset?: { date?: string; startTime?: string; endTime?: string; projectId?: number | string; taskId?: number | string } | null;
  onCancel: () => void;
  onSuccess: () => void;
}
