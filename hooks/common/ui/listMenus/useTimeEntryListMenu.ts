import useListMenu from '@/hooks/common/ui/useListMenu';
import type { SortField } from '@/types/lib';
import type { ExportColumn } from '@/types/hooks';
import formatDate from '@/lib/utils/money/formatDate';
import type { TimeEntry } from '@/features/time-tracking/types/models';
import { time, customerLabel } from './shared';

/* time entries */
const timeSort: SortField<TimeEntry>[] = [
  { label: 'Date', value: 'date', get: (t) => time(t.date) },
  { label: 'Entry Number', value: 'number', get: (t) => t.entryNumber },
  { label: 'Project', value: 'project', get: (t) => t.project },
  { label: 'Customer Name', value: 'customer', get: (t) => customerLabel(t.customer) },
  { label: 'Duration', value: 'duration', get: (t) => Number(t.duration ?? 0) },
  { label: 'Amount', value: 'amount', get: (t) => Number(t.amount ?? 0) },
];

const timeExport: ExportColumn<TimeEntry>[] = [
  { header: 'Entry Number', get: (t) => t.entryNumber },
  { header: 'Date', get: (t) => formatDate(t.date) },
  { header: 'Start', get: (t) => t.startTime },
  { header: 'End', get: (t) => t.endTime },
  { header: 'Duration (min)', get: (t) => t.duration },
  { header: 'Project', get: (t) => t.project },
  { header: 'Task', get: (t) => t.task?.name },
  { header: 'Customer', get: (t) => customerLabel(t.customer) },
  { header: 'Hourly Rate', get: (t) => t.hourlyRate },
  { header: 'Amount', get: (t) => t.amount },
  { header: 'Billable', get: (t) => (t.billable ? 'Yes' : 'No') },
  { header: 'Status', get: (t) => t.status },
  { header: 'Description', get: (t) => t.description },
];

const useTimeEntryListMenu = (rows: TimeEntry[], onRefresh: () => unknown) =>
  useListMenu({ rows, sortFields: timeSort, exportColumns: timeExport, filename: 'time-entries', importKind: 'timesheets', importLabel: 'Import Timesheet', onRefresh });

export default useTimeEntryListMenu;
