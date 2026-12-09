import type { ItemDetailTab, ItemType } from '@/features/items/types/items';

export const ITEM_TYPES: ItemType[] = ['Goods', 'Service'];

export const ITEM_DETAIL_TABS: ItemDetailTab[] = ['Overview', 'Transactions', 'History'];

export const TRANSACTION_TYPES = ['All', 'Invoices', 'Quotes'] as const;
