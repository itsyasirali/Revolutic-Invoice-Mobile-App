import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import axios from '@/lib/api';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';

export type CommentEntity = 'invoice' | 'quote' | 'project';

export interface RecordComment {
  id: number;
  authorType: 'customer' | 'business';
  authorName?: string | null;
  message: string;
  createdAt: string;
  visibleToCustomer?: boolean;
}

/** The comment thread of one record, shared with the customer portal. */
const useRecordComments = (entityType: CommentEntity, entityId: number | string) => {
  const [comments, setComments] = useState<RecordComment[]>([]);
  const [text, setText] = useState('');
  const [visible, setVisible] = useState(true);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await axios.get('/api/portal-admin/comments', { params: { entityType, entityId: Number(entityId) } });
      setComments(res.data?.comments ?? []);
    } catch (e) {
      console.error('Failed to load comments:', e);
    }
  }, [entityType, entityId]);

  useEffect(() => {
    load();
  }, [load]);

  const send = async () => {
    if (!text.trim()) return;
    setBusy(true);
    try {
      await axios.post('/api/portal-admin/comments', {
        entityType,
        entityId: Number(entityId),
        message: text.trim(),
        visibleToCustomer: visible,
      });
      setText('');
      await load();
    } catch (e) {
      Alert.alert('Error', getErrorMessage(e, 'Failed to add the comment'));
    } finally {
      setBusy(false);
    }
  };

  return { comments, text, setText, visible, setVisible, busy, send };
};

export default useRecordComments;
