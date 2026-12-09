import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import useRecordList from '@/hooks/common/data/useRecordList';
import useTimeEntryListMenu from '@/hooks/common/ui/listMenus/useTimeEntryListMenu';
import type { TimeEntry } from '@/features/time-tracking/types/models';

const useTimeEntryList = () => {
  const [showAdd, setShowAdd] = useState(false);
  const list = useRecordList<TimeEntry>({
    url: '/api/time-tracking',
    listKey: 'timeEntries',
    searchText: (t) =>
      `${t.entryNumber} ${t.project || ''} ${t.description || ''} ${t.customer?.customerName || ''} ${t.task?.name || ''}`,
    matchFilter: (t, f) => String(t.status || '').toLowerCase() === f,
  });

  const { rows, menu } = useTimeEntryListMenu(list.visible, list.refresh);

  useFocusEffect(
    useCallback(() => {
      list.reload();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  );

  return { showAdd, setShowAdd, list, rows, menu };
};

export default useTimeEntryList;
