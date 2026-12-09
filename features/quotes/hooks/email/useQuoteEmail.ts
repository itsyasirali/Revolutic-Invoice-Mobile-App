import axios from '@/lib/api';
import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useQuoteActions from '@/features/quotes/hooks/actions/useQuoteActions';
import showToast from '@/lib/utils/toast';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';
import type { Quote } from '@/features/quotes/types/models';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const splitEmails = (text: string) =>
  text
    .split(/[,;\s]+/)
    .map((e) => e.trim())
    .filter(Boolean);

const useQuoteEmail = () => {
  const { sendQuote } = useQuoteActions();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id, record } = useLocalSearchParams();
  const quoteId = Array.isArray(id) ? id[0] : id;

  const [quote, setQuote] = useState<Quote | null>(() => {
    try {
      const raw = Array.isArray(record) ? record[0] : record;
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(!quote);
  const [to, setTo] = useState<string[]>([]);
  const [newTo, setNewTo] = useState('');
  const [cc, setCc] = useState('');
  const [bcc, setBcc] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [attachPDF, setAttachPDF] = useState(true);
  const [sending, setSending] = useState(false);

  // Always refresh: the list copy has no customer contacts.
  useEffect(() => {
    axios
      .get(`/api/quotes/${quoteId}`)
      .then((r) => setQuote(r.data?.quote))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [quoteId]);

  // Prefill once the quote (and its customer contacts) is known.
  useEffect(() => {
    if (!quote) return;
    const emails = (quote.customer?.contacts ?? []).map((c) => c.email).filter(Boolean);
    setTo((prev) => (prev.length ? prev : Array.from(new Set(emails as string[])).slice(0, 1)));
    setSubject((s) => s || `Quote - ${quote.quoteNumber}`);
    setMessage(
      (m) =>
        m ||
        `Dear ${quote.customer?.customerName || quote.customer?.companyName || 'Customer'},\n\nThank you for your interest. Please find your quote ${quote.quoteNumber} attached.\n\nKind regards`
    );
  }, [quote]);

  const addTo = () => {
    const parsed = splitEmails(newTo);
    const bad = parsed.find((e) => !EMAIL.test(e));
    if (bad) return Alert.alert('Invalid email', `"${bad}" is not a valid email address.`);
    setTo((prev) => Array.from(new Set([...prev, ...parsed])));
    setNewTo('');
  };

  const send = async () => {
    const pending = splitEmails(newTo);
    const recipients = Array.from(new Set([...to, ...pending]));
    const ccList = splitEmails(cc);
    const bccList = splitEmails(bcc);
    if (recipients.length === 0) return Alert.alert('Recipient needed', 'Add at least one recipient.');
    const bad = [...recipients, ...ccList, ...bccList].find((e) => !EMAIL.test(e));
    if (bad) return Alert.alert('Invalid email', `"${bad}" is not a valid email address.`);

    setSending(true);
    try {
      await sendQuote(quoteId, {
        to: recipients,
        cc: ccList.length ? ccList : undefined,
        bcc: bccList.length ? bccList : undefined,
        subject,
        message,
        attachPDF,
      });
      showToast('success', 'Quote sent');
      router.replace({ pathname: '/quotes/[id]', params: { id: String(quoteId) } });
    } catch (e) {
      Alert.alert('Error', getErrorMessage(e, 'Failed to send quote'));
    } finally {
      setSending(false);
    }
  };

  return { loading, router, insets, quote, to, setTo, newTo, setNewTo, cc, setCc, bcc, setBcc, subject, setSubject, message, setMessage, attachPDF, setAttachPDF, sending, addTo, send };
};

export default useQuoteEmail;
