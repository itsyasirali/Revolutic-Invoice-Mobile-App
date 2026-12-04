import useListMenu from '@/hooks/common/ui/useListMenu';
import type { SortField } from '@/types/lib';
import type { ExportColumn } from '@/types/hooks';
import type { ListMenusRow } from '@/types/hooks';
import { time } from './shared';

/* items */
const itemSort: SortField<ListMenusRow>[] = [
  { label: 'Name', value: 'name', get: (i) => i.name },
  { label: 'Selling Price', value: 'price', get: (i) => Number(i.sellingPrice ?? 0) },
  { label: 'Unit', value: 'unit', get: (i) => i.unit },
  { label: 'Created Time', value: 'created', get: (i) => time(i.createdAt) },
];

const itemExport: ExportColumn<ListMenusRow>[] = [
  { header: 'Item Name', get: (i) => i.name },
  { header: 'Type', get: (i) => i.type },
  { header: 'Unit', get: (i) => i.unit },
  { header: 'Selling Price', get: (i) => i.sellingPrice },
  { header: 'Description', get: (i) => i.description },
  { header: 'Status', get: (i) => i.status },
];

const useItemListMenu = (rows: ListMenusRow[], onRefresh: () => unknown) =>
  useListMenu({ rows, sortFields: itemSort, exportColumns: itemExport, filename: 'items', importKind: 'items', importLabel: 'Import Items', onRefresh });

export default useItemListMenu;
