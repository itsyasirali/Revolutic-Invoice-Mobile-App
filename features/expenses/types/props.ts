import type { Expense } from '@/features/expenses/types/models';
export interface ExpenseFormProps {
  expense?: Expense | null;
  onCancel: () => void;
  onSuccess: () => void;
}
