import type { Line } from '@/features/quotes/types/props';

const emptyLine = (): Line => ({ itemId: '', name: '', quantity: '1', rate: '' });

export default emptyLine;
