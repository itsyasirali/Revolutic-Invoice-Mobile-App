import useSWR, { mutate as globalMutate } from 'swr';
import { UIInvoiceListItem } from '@/features/invoices/types/invoice/invoice';
import INVOICES_KEY from './INVOICES_KEY';

const removeInvoiceFromCache = (id: string) =>
    globalMutate(
        INVOICES_KEY,
        (current: UIInvoiceListItem[] | undefined) => (current ?? []).filter(i => i.id !== id),
        { revalidate: false },
    );

export default removeInvoiceFromCache;
