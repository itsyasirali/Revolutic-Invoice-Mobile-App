import type { Item } from '@/features/items/types/items';

export interface ItemFormProps {
  item?: Item | null;
  onSave?: (itemData: Partial<Item>) => Promise<{ success: boolean; error?: string }>;
  onCancel: () => void;
  onSuccess?: (item?: Item) => void;
  onSaveSuccess?: () => void;
  loading?: boolean;
}

export interface ItemTransactionsProps {
  itemId: string | number;
}
