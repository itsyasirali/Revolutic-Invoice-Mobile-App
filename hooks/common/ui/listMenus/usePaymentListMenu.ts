import useListMenu from '@/hooks/common/ui/useListMenu';
import type { SortField } from '@/types/lib';
import type { ExportColumn } from '@/types/hooks';
import formatDate from '@/lib/utils/money/formatDate';
import type { RawPaymentDoc } from '@/features/payments/types/payment/payment';
import { time, customerLabel } from './shared';

/* payments */
const paymentName = (p: RawPaymentDoc) => p.customerName || customerLabel(p.customer);

const paymentSort: SortField<RawPaymentDoc>[] = [
  { label: 'Date', value: 'date', get: (p) => time(p.paymentDate) },
  { label: 'RawPaymentDoc Number', value: 'number', get: (p) => Number(p.paymentNumber ?? 0) },
  { label: 'Customer Name', value: 'customer', get: paymentName },
  { label: 'Amount', value: 'amount', get: (p) => Number(p.amountReceived ?? p.amount ?? 0) },
];

const paymentExport: ExportColumn<RawPaymentDoc>[] = [
  { header: 'Date', get: (p) => formatDate(p.paymentDate) },
  { header: 'RawPaymentDoc Number', get: (p) => p.paymentNumber },
  { header: 'Reference Number', get: (p) => p.referenceNo ?? p.reference },
  { header: 'Customer Name', get: paymentName },
  { header: 'RawPaymentDoc Mode', get: (p) => p.paymentMode ?? p.paymentMethod },
  { header: 'Amount', get: (p) => p.amountReceived ?? p.amount },
  { header: 'Bank Charges', get: (p) => p.bankCharges },
  { header: 'Currency', get: (p) => p.currency },
  { header: 'Status', get: (p) => p.status },
];

const usePaymentListMenu = (rows: RawPaymentDoc[], onRefresh: () => unknown) =>
  useListMenu({ rows, sortFields: paymentSort, exportColumns: paymentExport, filename: 'payments', importKind: 'payments', importLabel: 'Import Payments', onRefresh });

export default usePaymentListMenu;
