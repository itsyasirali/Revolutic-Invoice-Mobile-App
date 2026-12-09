import { useCallback, useEffect, useState } from 'react';
import { Alert, Share } from 'react-native';
import axios from '@/lib/api';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';

export interface PortalAccessUser {
  id: number;
  email: string;
  status: string;
}

/** Customer portal access of one customer: invite a contact or remove access. */
const useCustomerPortal = (customerId: number | string) => {
  const url = `/api/customers/${customerId}/portal`;
  const [users, setUsers] = useState<PortalAccessUser[]>([]);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await axios.get(url);
      setUsers(res.data?.users ?? []);
    } catch (e) {
      console.error('Failed to load portal access:', e);
    }
  }, [url]);

  useEffect(() => {
    load();
  }, [load]);

  const invite = async (email: string) => {
    setBusy(true);
    try {
      const { data } = await axios.post(url, { email });
      await load();
      if (data.emailed) return Alert.alert('Portal Invitation', `Invitation emailed to ${email}`);
      Alert.alert('Portal Invitation', 'The email could not be sent. Share the link yourself.', [
        { text: 'Close', style: 'cancel' },
        { text: 'Share link', onPress: () => Share.share({ message: data.link }) },
      ]);
    } catch (e) {
      Alert.alert('Error', getErrorMessage(e, 'Failed to invite the contact'));
    } finally {
      setBusy(false);
    }
  };

  const remove = (user: PortalAccessUser) =>
    Alert.alert('Remove access', `Remove portal access for ${user.email}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          try {
            await axios.delete(`${url}?userId=${user.id}`);
            await load();
          } catch (e) {
            Alert.alert('Error', getErrorMessage(e, 'Failed to remove access'));
          }
        },
      },
    ]);

  return { users, busy, invite, remove };
};

export default useCustomerPortal;
