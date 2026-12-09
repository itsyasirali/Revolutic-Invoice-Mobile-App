import useListMenu from '@/hooks/common/ui/useListMenu';
import type { SortField } from '@/types/lib';
import type { ExportColumn } from '@/types/hooks';
import formatDate from '@/lib/utils/money/formatDate';
import type { UIInvoiceListItem } from '@/features/invoices/types/invoice/invoice';
import { time } from './shared';

/* invoices (list items are { invoiceNumber, customerName, date, dueDate, amount, currency, status, raw }) */
const invoiceSort: SortField<UIInvoiceListItem>[] = [
  { label: 'Invoice Number', value: 'number', get: (i) => i.invoiceNumber },
  { label: 'Customer Name', value: 'customer', get: (i) => i.customerName },
  { label: 'Date', value: 'date', get: (i) => time(i.date) },
  { label: 'Due Date', value: 'due', get: (i) => time(i.dueDate) },
  { label: 'Amount', value: 'amount', get: (i) => Number(i.amount ?? 0) },
];

const invoiceExport: ExportColumn<UIInvoiceListItem>[] = [
  { header: 'Invoice Number', get: (i) => i.invoiceNumber },
  { header: 'Customer Name', get: (i) => i.customerName },
  { header: 'Email', get: (i) => i.raw?.customer?.contacts?.[0]?.email ?? i.raw?.customerEmail },
  { header: 'Date', get: (i) => formatDate(i.date) },
  { header: 'Due Date', get: (i) => formatDate(i.dueDate) },
  { header: 'Amount', get: (i) => i.amount },
  { header: 'Currency', get: (i) => i.currency },
  { header: 'Status', get: (i) => i.status },
];

const useInvoiceListMenu = (rows: UIInvoiceListItem[], onRefresh: () => unknown) =>
  useListMenu({ rows, sortFields: invoiceSort, exportColumns: invoiceExport, filename: 'invoices', importKind: 'invoices', importLabel: 'Import Invoices', onRefresh });

export default useInvoiceListMenu;
