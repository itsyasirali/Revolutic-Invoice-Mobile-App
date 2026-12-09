import useListMenu from '@/hooks/common/ui/useListMenu';
import type { SortField } from '@/types/lib';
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

const useTimeEntryListMenu = (rows: TimeEntry[]) => useListMenu({ rows, sortFields: timeSort });

export default useTimeEntryListMenu;
