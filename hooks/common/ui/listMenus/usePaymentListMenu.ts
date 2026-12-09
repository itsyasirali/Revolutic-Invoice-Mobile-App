import useListMenu from '@/hooks/common/ui/useListMenu';
import type { SortField } from '@/types/lib';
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

const usePaymentListMenu = (rows: RawPaymentDoc[]) => useListMenu({ rows, sortFields: paymentSort });

export default usePaymentListMenu;
