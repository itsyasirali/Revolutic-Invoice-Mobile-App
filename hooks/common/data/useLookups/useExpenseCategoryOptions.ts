import { useEffect, useMemo, useState } from 'react';
import axios from '@/lib/api';
import type { DropdownOption } from '@/types/components/ui';

/** Offered in the category list even before an organization has used them. */
const DEFAULT_EXPENSE_CATEGORIES = [
  "Advertising & Marketing",
  "Bank Charges",
  "Fuel",
  "IT & Internet",
  "Meals & Entertainment",
  "Office Supplies",
  "Rent",
  "Repairs & Maintenance",
  "Salaries",
  "Software Subscriptions",
  "Telephone",
  "Travel",
  "Utilities",
  "Other",
] as const;

/** Expense categories as dropdown options. */
const useExpenseCategoryOptions = () => {
  const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);
  useEffect(() => {
    axios
      .get('/api/expenses/categories')
      .then((r) => setCategories(r.data?.categories ?? []))
      .catch(() => setCategories([]));
  }, []);
  // Keyed by name: the server finds or creates the category when the expense is saved.
  const options: DropdownOption[] = useMemo(
    () =>
      Array.from(
        new Map(
          [...DEFAULT_EXPENSE_CATEGORIES, ...categories.map((c) => c.name)].map((n) => [n.toLowerCase(), n])
        ).values()
      )
        .sort((a, b) => a.localeCompare(b))
        .map((name) => ({ label: name, value: name })),
    [categories]
  );
  return { categories, options };
};

export default useExpenseCategoryOptions;
