import { useEffect, useState } from 'react';
import axios from '@/lib/api';
import type { ItemTransaction } from '@/features/items/types/items';

/** Invoices and quotes that use one item. */
const useItemTransactions = (itemId: string | number) => {
    const [rows, setRows] = useState<ItemTransaction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!itemId) return;
        let active = true;
        setLoading(true);
        axios
            .get(`/api/items/${itemId}/transactions`)
            .then((res) => {
                if (active) setRows(res.data?.transactions ?? []);
            })
            .catch((err) => console.error('Failed to load item transactions:', err))
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [itemId]);

    return { rows, loading };
};

export default useItemTransactions;
