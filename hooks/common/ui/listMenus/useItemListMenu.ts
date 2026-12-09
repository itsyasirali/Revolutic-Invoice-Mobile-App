import useListMenu from '@/hooks/common/ui/useListMenu';
import type { SortField } from '@/types/lib';
import type { Item } from '@/features/items/types/items';
import { time } from './shared';

/* items */
const itemSort: SortField<Item>[] = [
  { label: 'Name', value: 'name', get: (i) => i.name },
  { label: 'Selling Price', value: 'price', get: (i) => Number(i.sellingPrice ?? 0) },
  { label: 'Unit', value: 'unit', get: (i) => i.unit },
  { label: 'Created Time', value: 'created', get: (i) => time(i.createdAt) },
];

const useItemListMenu = (rows: Item[]) => useListMenu({ rows, sortFields: itemSort });

export default useItemListMenu;
