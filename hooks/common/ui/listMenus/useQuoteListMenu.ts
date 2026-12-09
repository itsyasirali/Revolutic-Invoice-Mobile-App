import useListMenu from '@/hooks/common/ui/useListMenu';
import type { SortField } from '@/types/lib';
import type { Quote } from '@/features/quotes/types/models';
import { time, customerLabel } from './shared';

/* quotes */
const quoteSort: SortField<Quote>[] = [
  { label: 'Quote Number', value: 'number', get: (q) => q.quoteNumber },
  { label: 'Customer Name', value: 'customer', get: (q) => customerLabel(q.customer) },
  { label: 'Date', value: 'date', get: (q) => time(q.quoteDate) },
  { label: 'Expiry Date', value: 'expiry', get: (q) => time(q.expiryDate) },
  { label: 'Amount', value: 'amount', get: (q) => Number(q.total ?? 0) },
];

const useQuoteListMenu = (rows: Quote[]) => useListMenu({ rows, sortFields: quoteSort });

export default useQuoteListMenu;
