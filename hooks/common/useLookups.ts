import { useEffect, useMemo, useState } from 'react';
import axios from '@/lib/api';
import useCustomerList from '@/features/customers/hooks/useCustomerList';
import { useItemList } from '@/features/items/hooks/useItemList';
import type { DropdownOption } from '@/components/ui/SearchableDropdown';

const isActive = (status?: string) => !String(status || '').toLowerCase().includes('inactive');

/** Active customers as dropdown options (full list is returned for lookups). */
export const useCustomerOptions = () => {
  const { customers } = useCustomerList();
  const options: DropdownOption[] = useMemo(
    () =>
      customers
        .filter((c: any) => isActive(c.status))
        .map((c: any) => ({
          label: c.displayName || c.companyName || 'Unknown Customer',
          value: c.id,
          sublabel: [c.companyName, c.email].filter(Boolean).join(' • ') || undefined,
        })),
    [customers]
  );
  return { customers, options };
};

/** Active items as dropdown options. */
export const useItemOptions = () => {
  const { items } = useItemList();
  const options: DropdownOption[] = useMemo(
    () =>
      items
        .filter((i: any) => isActive(i.status))
        .map((i: any) => ({
          label: i.name || 'Unnamed Item',
          value: i.id,
          sublabel: i.sellingPrice ? `Price: ${i.sellingPrice} | Unit: ${i.unit || '-'}` : undefined,
        })),
    [items]
  );
  return { items, options };
};

/** Projects as dropdown options (for expenses). */
export const useProjectOptions = () => {
  const [projects, setProjects] = useState<any[]>([]);
  useEffect(() => {
    axios
      .get('/api/projects')
      .then((r) => setProjects(r.data?.projects ?? []))
      .catch(() => setProjects([]));
  }, []);
  const options: DropdownOption[] = useMemo(
    () =>
      projects.map((p) => ({
        label: p.name,
        value: p.id,
        sublabel: [p.projectNumber, p.customer?.displayName || p.customer?.companyName].filter(Boolean).join(' • ') || undefined,
      })),
    [projects]
  );
  return { projects, options };
};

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
export const useExpenseCategoryOptions = () => {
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
