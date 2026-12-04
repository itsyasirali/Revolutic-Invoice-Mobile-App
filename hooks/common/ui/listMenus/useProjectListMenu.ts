import useListMenu from '@/hooks/common/ui/useListMenu';
import type { SortField } from '@/types/lib';
import type { ExportColumn } from '@/types/hooks';
import type { ListMenusRow } from '@/types/hooks';
import { time, customerLabel } from './shared';

/* projects */
const projectSort: SortField<ListMenusRow>[] = [
  { label: 'Project Name', value: 'name', get: (p) => p.name },
  { label: 'Project Code', value: 'code', get: (p) => p.projectNumber },
  { label: 'Customer Name', value: 'customer', get: (p) => customerLabel(p.customer) },
  { label: 'Status', value: 'status', get: (p) => p.status },
  { label: 'Created Time', value: 'created', get: (p) => time(p.createdAt) },
];

const projectExport: ExportColumn<ListMenusRow>[] = [
  { header: 'Project Name', get: (p) => p.name },
  { header: 'Project Code', get: (p) => p.projectNumber },
  { header: 'Customer Name', get: (p) => customerLabel(p.customer) },
  { header: 'Status', get: (p) => p.status },
  { header: 'Billing Method', get: (p) => p.billingMethod },
  { header: 'Hourly Rate', get: (p) => p.hourlyRate },
  { header: 'Fixed Amount', get: (p) => p.fixedAmount },
  { header: 'Description', get: (p) => p.description },
];

const useProjectListMenu = (rows: ListMenusRow[], onRefresh: () => unknown) =>
  useListMenu({ rows, sortFields: projectSort, exportColumns: projectExport, filename: 'projects', importKind: 'projects', importLabel: 'Import Projects', onRefresh });

export default useProjectListMenu;
