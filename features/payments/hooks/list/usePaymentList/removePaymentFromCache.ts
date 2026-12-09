import useSWR, { mutate as globalMutate } from 'swr';
import type { RawPaymentDoc } from '@/features/payments/types/payment/payment';
import { paymentsKey } from './shared';

const removePaymentFromCache = (id: string) =>
    globalMutate(
        paymentsKey('all'),
        (current: RawPaymentDoc[] | undefined) => (current ?? []).filter(p => p.id !== id),
        { revalidate: false },
    );

export default removePaymentFromCache;
