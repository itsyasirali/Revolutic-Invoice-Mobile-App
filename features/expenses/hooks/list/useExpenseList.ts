import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import useRecordList from '@/hooks/common/data/useRecordList';
import useExpenseListMenu from '@/hooks/common/ui/listMenus/useExpenseListMenu';
import type { Expense } from '@/features/expenses/types/models';

const useExpenseList = () => {
  const [showAdd, setShowAdd] = useState(false);
  const list = useRecordList<Expense>({
    url: '/api/expenses',
    listKey: 'expenses',
    searchText: (e) =>
      `${e.expenseNumber} ${e.description || ''} ${e.category?.name || ''} ${e.customer?.customerName || ''}`,
    matchFilter: (e, f) => String(e.status || '').toLowerCase() === f,
  });

  const { rows, menu } = useExpenseListMenu(list.visible, list.refresh);

  useFocusEffect(
    useCallback(() => {
      list.reload();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  );

  return { showAdd, setShowAdd, list, rows, menu };
};

export default useExpenseList;
