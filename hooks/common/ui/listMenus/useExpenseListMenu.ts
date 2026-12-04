import useListMenu from '@/hooks/common/ui/useListMenu';
import type { SortField } from '@/types/lib';
import type { ExportColumn } from '@/types/hooks';
import formatDate from '@/lib/utils/money/formatDate';
import type { ListMenusRow } from '@/types/hooks';
import { time, customerLabel } from './shared';

/* expenses */
const expenseSort: SortField<ListMenusRow>[] = [
  { label: 'Date', value: 'date', get: (e) => time(e.expenseDate) },
  { label: 'Expense #', value: 'number', get: (e) => e.expenseNumber },
  { label: 'Customer Name', value: 'customer', get: (e) => customerLabel(e.customer) },
  { label: 'Category', value: 'category', get: (e) => e.category?.name },
  { label: 'Amount', value: 'amount', get: (e) => Number(e.total ?? 0) },
  { label: 'Status', value: 'status', get: (e) => e.status },
];

const expenseExport: ExportColumn<ListMenusRow>[] = [
  { header: 'Expense #', get: (e) => e.expenseNumber },
  { header: 'Date', get: (e) => formatDate(e.expenseDate) },
  { header: 'Customer', get: (e) => customerLabel(e.customer) },
  { header: 'Category', get: (e) => e.category?.name },
  { header: 'Description', get: (e) => e.description },
  { header: 'Amount', get: (e) => e.amount },
  { header: 'Tax', get: (e) => e.tax },
  { header: 'Total', get: (e) => e.total },
  { header: 'Currency', get: (e) => e.currency },
  { header: 'Billable', get: (e) => (e.billable ? 'Yes' : 'No') },
  { header: 'Status', get: (e) => e.status },
];

const useExpenseListMenu = (rows: ListMenusRow[], onRefresh: () => unknown) =>
  useListMenu({ rows, sortFields: expenseSort, exportColumns: expenseExport, filename: 'expenses', importKind: 'expenses', importLabel: 'Import Expenses', onRefresh });

export default useExpenseListMenu;
