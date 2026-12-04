import { useCallback } from 'react';
import { Alert } from 'react-native';
import axios from '@/lib/api';
import confirmDelete from '@/lib/utils/confirmDelete';

// Confirm, then DELETE `${path}/${id}`, then call onDone. Shows the server error if it fails.
const useDeleteRecord = (path: string, onDone: () => void) => {
  const remove = useCallback(
    (id: string | number) =>
      confirmDelete({
        onConfirm: async () => {
          try {
            await axios.delete(`${path}/${id}`);
            onDone();
          } catch (e: any) {
            Alert.alert('Error', e?.response?.data?.message || 'Delete failed');
          }
        },
      }),
    [path, onDone],
  );

  return { remove };
};

export default useDeleteRecord;
