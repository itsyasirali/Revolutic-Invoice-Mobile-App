import useListMenu from '@/hooks/common/ui/useListMenu';
import type { SortField } from '@/types/lib';
import type { Customer } from '@/features/customers/types/customer';
import { time } from './shared';

/* customers */
const customerSort: SortField<Customer>[] = [
  { label: 'Name', value: 'name', get: (c) => c.customerName },
  { label: 'Company Name', value: 'company', get: (c) => c.companyName },
  { label: 'Receivables', value: 'receivables', get: (c) => Number(c.receivables ?? 0) },
  { label: 'Created Time', value: 'created', get: (c) => time(c.createdAt) },
];

const useCustomerListMenu = (rows: Customer[]) => useListMenu({ rows, sortFields: customerSort });

export default useCustomerListMenu;
