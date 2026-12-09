import { useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import showToast from '@/lib/utils/toast';
import useCustomerStatement from '@/features/customers/hooks/statement/useCustomerStatement';
import type { StatementRange } from '@/features/customers/types/statement';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const splitEmails = (text: string) =>
  text
    .split(/[,;\s]+/)
    .map((e) => e.trim())
    .filter(Boolean);
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/** Compose and send a customer statement by email. */
const useCustomerStatementEmail = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const id = first(params.id);
  const statement = useCustomerStatement(id, {
    range: (first(params.range) as StatementRange) || 'all',
    from: first(params.from) || '',
    to: first(params.to) || '',
  });
  const { customer, customerName } = statement;

  const [to, setTo] = useState<string[]>([]);
  const [newTo, setNewTo] = useState('');
  const [cc, setCc] = useState('');
  const [bcc, setBcc] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const initialised = useRef(false);

  useEffect(() => {
    if (!customer || initialised.current) return;
    initialised.current = true;
    const all = Array.from(
      new Set([customer.email, ...(customer.contacts ?? []).map((c: any) => c.email)].filter((e): e is string => !!e && EMAIL.test(e)))
    );
    setTo(all.slice(0, 1));
    setSubject(`Statement of Account - ${customerName}`.trim());
    setMessage(
      `Dear ${customerName},\n\nPlease find attached your statement of account for your records.\n\nIf you have any questions, please feel free to contact us.\n\nThank you for your business.`
    );
  }, [customer, customerName]);

  const addTo = () => {
    const value = newTo.trim();
    if (!value) return;
    if (!EMAIL.test(value)) return Alert.alert('Invalid email', 'Please enter a valid email address.');
    if (!to.includes(value)) setTo((p) => [...p, value]);
    setNewTo('');
  };

  const send = async () => {
    const ccList = splitEmails(cc);
    const bccList = splitEmails(bcc);
    if (to.length === 0) return Alert.alert('Recipient required', 'Please add at least one recipient.');
    const bad = [...to, ...ccList, ...bccList].find((e) => !EMAIL.test(e));
    if (bad) return Alert.alert('Invalid email', `"${bad}" is not a valid email address.`);
    setSending(true);
    try {
      await statement.sendEmail({ to, cc: ccList, bcc: bccList, subject, message });
      showToast('success', 'Statement sent');
      router.back();
    } catch (e) {
      Alert.alert('Error', getErrorMessage(e, 'Failed to send statement'));
    } finally {
      setSending(false);
    }
  };

  return { router, statement, loading: statement.loading, to, setTo, newTo, setNewTo, cc, setCc, bcc, setBcc, subject, setSubject, message, setMessage, sending, addTo, send };
};

export default useCustomerStatementEmail;
