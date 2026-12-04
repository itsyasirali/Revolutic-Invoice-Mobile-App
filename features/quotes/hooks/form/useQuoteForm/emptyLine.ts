import type { Line, QuoteFormProps } from '@/features/quotes/types/props';

const emptyLine = (): Line => ({ itemId: '', name: '', quantity: '1', rate: '', discount: '', tax: '' });

export default emptyLine;
