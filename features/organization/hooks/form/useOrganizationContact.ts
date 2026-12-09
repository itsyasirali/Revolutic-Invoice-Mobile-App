import { useState } from 'react';
import axios from '@/lib/api';
import getCachedUser from '@/features/auth/hooks/session/useProfile/getCachedUser';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';

/** Request for more organizations once the limit is reached */
const useOrganizationContact = () => {
  const user = getCachedUser() as { name?: string; email?: string } | null;
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [organizationCount, setOrganizationCount] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim() || !phone.trim() || !organizationCount.trim() || !message.trim()) {
      return setError('Name, phone number, organizations required and message are required');
    }
    setError('');
    setLoading(true);
    try {
      await axios.post('/api/organizations/contact', { name: name.trim(), phone: phone.trim(), organizationCount: Number(organizationCount), message: message.trim() });
      setSent(true);
    } catch (err) {
      setError(getErrorMessage(err, 'Could not send your request. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return { name, setName, phone, setPhone, organizationCount, setOrganizationCount, message, setMessage, error, loading, sent, handleSubmit };
};

export default useOrganizationContact;
