import type { StatementRange } from '@/features/customers/types/statement';

const statementRangeOptions: { value: StatementRange; label: string }[] = [
  { value: 'all', label: 'All Time' },
  { value: 'custom', label: 'Custom Date Range' },
  { value: 'today', label: 'Today' },
  { value: 'thisWeek', label: 'This Week' },
  { value: 'thisMonth', label: 'This Month' },
  { value: 'thisQuarter', label: 'This Quarter' },
  { value: 'thisYear', label: 'This Year' },
  { value: 'yesterday', label: 'Yesterday' },
  { value: 'prevWeek', label: 'Previous Week' },
  { value: 'prevMonth', label: 'Previous Month' },
  { value: 'prevQuarter', label: 'Previous Quarter' },
  { value: 'prevYear', label: 'Previous Year' },
  { value: '1m', label: 'Last 1 Month' },
  { value: '3m', label: 'Last 3 Months' },
  { value: '6m', label: 'Last 6 Months' },
  { value: '1y', label: 'Last 1 Year' },
];

export default statementRangeOptions;
