import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import useRecord from '@/hooks/common/data/useRecord';
import useDeleteRecord from '@/hooks/common/data/useDeleteRecord';

const useTimeEntryDetails = () => {
  const router = useRouter();
  const { id, record } = useLocalSearchParams();
  const { payload, loading, reload } = useRecord<any>('/api/time-tracking', id, record, 'timeEntry');
  const [showEdit, setShowEdit] = useState(false);
  const entry = payload?.timeEntry;

  const handleBack = () => (router.canGoBack() ? router.back() : router.replace('/time-tracking' as any));

  const { remove } = useDeleteRecord('/api/time-tracking', handleBack);
  const handleDelete = () => remove(entry.id);

  return { loading, reload, showEdit, setShowEdit, entry, handleBack, handleDelete };
};

export default useTimeEntryDetails;
