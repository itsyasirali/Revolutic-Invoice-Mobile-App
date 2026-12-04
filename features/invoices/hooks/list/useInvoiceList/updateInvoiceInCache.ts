import useSWR, { mutate as globalMutate } from 'swr';
import { UIInvoiceListItem } from '@/features/invoices/types/invoice/invoice';
import INVOICES_KEY from './INVOICES_KEY';

// Cache mutation helpers for instant in-place updates without refetch flicker
const updateInvoiceInCache = (invoice: UIInvoiceListItem) =>
    globalMutate(
        INVOICES_KEY,
        (current: UIInvoiceListItem[] | undefined) => {
            const list = current ?? [];
            const idx = list.findIndex(i => i.id === invoice.id);
            return idx >= 0 ? [...list.slice(0, idx), invoice, ...list.slice(idx + 1)] : [invoice, ...list];
        },
        { revalidate: false },
    );

export default updateInvoiceInCache;
