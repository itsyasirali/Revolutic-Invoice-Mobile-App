import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import useRecordList from '@/hooks/common/data/useRecordList';
import useProjectListMenu from '@/hooks/common/ui/listMenus/useProjectListMenu';

const useProjectList = () => {
  const [showAdd, setShowAdd] = useState(false);
  const list = useRecordList<any>({
    url: '/api/projects',
    listKey: 'projects',
    searchText: (p) => `${p.name} ${p.projectNumber} ${p.customer?.customerName || ''} ${p.customer?.companyName || ''}`,
    matchFilter: (p, f) => String(p.status || '').toLowerCase() === f,
  });

  const { rows, menu } = useProjectListMenu(list.visible, list.refresh);

  useFocusEffect(
    useCallback(() => {
      list.reload();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  );

  return { showAdd, setShowAdd, list, rows, menu };
};

export default useProjectList;
