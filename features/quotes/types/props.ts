export interface Line {
  itemId: string | number | '';
  name: string;
  quantity: string;
  rate: string;
}

export interface QuoteFormProps {
  quote?: any | null;
  onCancel: () => void;
  onSuccess: () => void;
}
