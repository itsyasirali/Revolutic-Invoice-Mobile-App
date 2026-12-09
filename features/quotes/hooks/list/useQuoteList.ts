import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import useRecordList from '@/hooks/common/data/useRecordList';
import useQuoteListMenu from '@/hooks/common/ui/listMenus/useQuoteListMenu';
import type { Quote } from '@/features/quotes/types/models';

const useQuoteList = () => {
  const [showAdd, setShowAdd] = useState(false);
  const list = useRecordList<Quote>({
    url: '/api/quotes',
    listKey: 'quotes',
    searchText: (q) => `${q.quoteNumber ?? ''} ${q.referenceNumber || ''} ${q.customer?.customerName || ''} ${q.customer?.companyName || ''}`,
    matchFilter: (q, f) => String(q.status || '').toLowerCase() === f,
  });

  const { rows, menu } = useQuoteListMenu(list.visible, list.refresh);

  useFocusEffect(
    useCallback(() => {
      list.reload();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  );

  return { showAdd, setShowAdd, list, rows, menu };
};

export default useQuoteList;
