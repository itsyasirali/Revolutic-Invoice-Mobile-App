import useSWR, { mutate as globalMutate } from 'swr';
import { Payment } from '@/features/payments/types/payment/payment';
import { paymentsKey } from './shared';

// Cache mutation helpers for instant in-place updates without refetch flicker
const updatePaymentInCache = (payment: Payment) =>
    globalMutate(
        paymentsKey('all'),
        (current: Payment[] | undefined) => {
            const list = current ?? [];
            const idx = list.findIndex(p => p.id === payment.id);
            return idx >= 0 ? [...list.slice(0, idx), payment, ...list.slice(idx + 1)] : [payment, ...list];
        },
        { revalidate: false },
    );

export default updatePaymentInCache;
