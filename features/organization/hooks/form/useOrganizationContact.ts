import { useState } from 'react';
import axios from '@/lib/api';
import getCachedUser from '@/features/auth/hooks/session/useProfile/getCachedUser';

/** Request for more organizations once the limit is reached */
const useOrganizationContact = () => {
  const user = getCachedUser() as { name?: string; email?: string } | null;
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim() || !message.trim()) return setError('Name and message are required');
    setError('');
    setLoading(true);
    try {
      await axios.post('/api/organizations/contact', { name: name.trim(), phone: phone.trim(), message: message.trim() });
      setSent(true);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Could not send your request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return { name, setName, phone, setPhone, message, setMessage, error, loading, sent, handleSubmit };
};

export default useOrganizationContact;
