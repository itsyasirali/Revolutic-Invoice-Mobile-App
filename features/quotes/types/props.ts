import type { Quote, QuoteItem } from '@/features/quotes/types/models';
export interface Line {
  itemId: string | number | '';
  name: string;
  quantity: string;
  rate: string;
}

export interface QuoteFormProps {
  quote?: Quote | null;
  onCancel: () => void;
  onSuccess: () => void;
}
