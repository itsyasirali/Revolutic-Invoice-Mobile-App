import { useState } from 'react';
import { Alert } from 'react-native';
import axios from '@/lib/api';
import showToast from '@/lib/utils/toast';
import sanitizeAmount from '@/lib/utils/money/sanitizeAmount';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';
import type { InvoiceWriteOff, RawInvoiceDoc } from '@/features/invoices/types/invoice/invoice';

const CLOSED = ['Draft', 'Paid', 'Cancelled', 'Written Off'];

/** Writing off part or all of an invoice's balance, and reversing it. */
const useWriteOffInvoice = (invoice: RawInvoiceDoc, onChanged: () => Promise<void>) => {
  const [open, setOpen] = useState(false);
  const [amount, setAmountText] = useState('');
  const [reason, setReason] = useState('');
  const [saving, setSaving] = useState(false);

  const max = Number(Number(invoice?.remaining || 0).toFixed(2));
  const writtenOff: number = (invoice?.writeOffs ?? []).reduce(
    (sum: number, w: InvoiceWriteOff) => sum + (w.reversedAt ? 0 : Number(w.amount || 0)),
    0,
  );
  const tooHigh = Number(amount) > max;

  const openWriteOff = () => {
    setAmountText('');
    setReason('');
    setOpen(true);
  };

  const run = async (url: string, body: object | undefined, done: string) => {
    setSaving(true);
    try {
      await axios.post(url, body);
      await onChanged();
      setOpen(false);
      showToast('success', done);
    } catch (e) {
      Alert.alert('Error', getErrorMessage(e, 'Request failed'));
    } finally {
      setSaving(false);
    }
  };

  const submit = () =>
    run(`/api/invoices/${invoice.id}/write-off`, { amount: Number(amount), reason: reason.trim() }, 'Invoice written off');

  const reverse = () =>
    Alert.alert('Reverse Write-off', 'Add the written-off amount back to the balance?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reverse', onPress: () => run(`/api/invoices/${invoice.id}/write-off/reverse`, undefined, 'Write-off reversed') },
    ]);

  return {
    open,
    close: () => setOpen(false),
    openWriteOff,
    reverse,
    submit,
    amount,
    setAmount: (value: string) => setAmountText(sanitizeAmount(value)),
    reason,
    setReason,
    saving,
    max,
    writtenOff,
    amountError: tooHigh ? `Amount cannot be more than the remaining balance (${max})` : '',
    canSubmit: Number(amount) > 0 && !tooHigh && !!reason.trim() && !saving,
    canWriteOff: !!invoice && !CLOSED.includes(invoice.status ?? '') && max > 0,
  };
};

export default useWriteOffInvoice;
