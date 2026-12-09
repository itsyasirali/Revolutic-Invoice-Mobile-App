import { useState } from 'react';
import useItemTransactions from '@/features/items/hooks/details/useItemTransactions';
import { TRANSACTION_TYPES } from '@/features/items/helpers/constants';

/** Transactions of an item, narrowed by the selected type */
const useItemTransactionFilter = (itemId: Parameters<typeof useItemTransactions>[0]) => {
  const { rows: all, loading } = useItemTransactions(itemId);
  const [type, setType] = useState<(typeof TRANSACTION_TYPES)[number]>('All');
  const rows = type === 'All' ? all : all.filter((t) => `${t.type}s` === type);

  return { rows, loading, type, setType };
};

export default useItemTransactionFilter;
