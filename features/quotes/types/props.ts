export interface Line {
  itemId: string | number | '';
  name: string;
  quantity: string;
  rate: string;
  discount: string;
  tax: string;
}

export interface QuoteFormProps {
  quote?: any | null;
  onCancel: () => void;
  onSuccess: () => void;
}
