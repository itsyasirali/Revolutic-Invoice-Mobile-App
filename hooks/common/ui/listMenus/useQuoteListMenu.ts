import useListMenu from '@/hooks/common/ui/useListMenu';
import type { SortField } from '@/types/lib';
import type { ExportColumn } from '@/types/hooks';
import formatDate from '@/lib/utils/money/formatDate';
import type { ListMenusRow } from '@/types/hooks';
import { time, customerLabel } from './shared';

/* quotes */
const quoteSort: SortField<ListMenusRow>[] = [
  { label: 'Quote Number', value: 'number', get: (q) => q.quoteNumber },
  { label: 'Customer Name', value: 'customer', get: (q) => customerLabel(q.customer) },
  { label: 'Date', value: 'date', get: (q) => time(q.quoteDate) },
  { label: 'Expiry Date', value: 'expiry', get: (q) => time(q.expiryDate) },
  { label: 'Amount', value: 'amount', get: (q) => Number(q.total ?? 0) },
];

const quoteExport: ExportColumn<ListMenusRow>[] = [
  { header: 'Quote Number', get: (q) => q.quoteNumber },
  { header: 'Customer Name', get: (q) => customerLabel(q.customer) },
  { header: 'Date', get: (q) => formatDate(q.quoteDate) },
  { header: 'Expiry Date', get: (q) => formatDate(q.expiryDate) },
  { header: 'Reference', get: (q) => q.referenceNumber },
  { header: 'Total', get: (q) => q.total },
  { header: 'Currency', get: (q) => q.currency },
  { header: 'Status', get: (q) => q.status },
];

const useQuoteListMenu = (rows: ListMenusRow[], onRefresh: () => unknown) =>
  useListMenu({ rows, sortFields: quoteSort, exportColumns: quoteExport, filename: 'quotes', importKind: 'quotes', importLabel: 'Import Quotes', onRefresh });

export default useQuoteListMenu;
