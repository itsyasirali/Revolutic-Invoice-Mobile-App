import useListMenu from '@/hooks/common/ui/useListMenu';
import type { SortField } from '@/types/lib';
import type { Expense } from '@/features/expenses/types/models';
import { time, customerLabel } from './shared';

/* expenses */
const expenseSort: SortField<Expense>[] = [
  { label: 'Date', value: 'date', get: (e) => time(e.expenseDate) },
  { label: 'Expense #', value: 'number', get: (e) => e.expenseNumber },
  { label: 'Customer Name', value: 'customer', get: (e) => customerLabel(e.customer) },
  { label: 'Category', value: 'category', get: (e) => e.category?.name },
  { label: 'Amount', value: 'amount', get: (e) => Number(e.total ?? 0) },
  { label: 'Status', value: 'status', get: (e) => e.status },
];

const useExpenseListMenu = (rows: Expense[]) => useListMenu({ rows, sortFields: expenseSort });

export default useExpenseListMenu;
