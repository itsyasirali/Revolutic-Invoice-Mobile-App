import useListMenu from '@/hooks/common/ui/useListMenu';
import type { SortField } from '@/types/lib';
import type { ExportColumn } from '@/types/hooks';
import formatDate from '@/lib/utils/money/formatDate';
import type { ListMenusRow } from '@/types/hooks';
import { time } from './shared';

/* customers */
const customerSort: SortField<ListMenusRow>[] = [
  { label: 'Name', value: 'name', get: (c) => c.customerName },
  { label: 'Company Name', value: 'company', get: (c) => c.companyName },
  { label: 'Receivables', value: 'receivables', get: (c) => Number(c.receivables ?? 0) },
  { label: 'Created Time', value: 'created', get: (c) => time(c.createdAt) },
];

const additionalContacts = (c: ListMenusRow) =>
  (c.contacts ?? [])
    .slice(1)
    .map((p: ListMenusRow) => [`${p.firstName ?? ''} ${p.lastName ?? ''}`.trim(), p.email ? `<${p.email}>` : '', p.contact ?? ''].filter(Boolean).join(' '))
    .filter(Boolean)
    .join('; ');

const customerExport: ExportColumn<ListMenusRow>[] = [
  { header: 'Display Name', get: (c) => c.customerName },
  { header: 'Company Name', get: (c) => c.companyName },
  { header: 'Customer Type', get: (c) => c.customerType },
  { header: 'Contact First Name', get: (c) => c.contacts?.[0]?.firstName },
  { header: 'Contact Last Name', get: (c) => c.contacts?.[0]?.lastName },
  { header: 'Contact Email', get: (c) => c.contacts?.[0]?.email },
  { header: 'Contact Phone', get: (c) => c.contacts?.[0]?.contact },
  { header: 'Additional Contacts', get: additionalContacts },
  { header: 'Currency', get: (c) => c.currency },
  { header: 'Status', get: (c) => c.status },
  { header: 'Receivables', get: (c) => c.receivables },
  { header: 'Address', get: (c) => c.address },
  { header: 'Created Time', get: (c) => formatDate(c.createdAt) },
];

const useCustomerListMenu = (rows: ListMenusRow[], onRefresh: () => unknown) =>
  useListMenu({ rows, sortFields: customerSort, exportColumns: customerExport, filename: 'customers', importKind: 'contacts', importLabel: 'Import Customers', onRefresh });

export default useCustomerListMenu;
