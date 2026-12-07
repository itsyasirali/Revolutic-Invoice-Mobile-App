import IP from '@/lib/native/IP';
import { useState } from 'react';
import useConvertToInvoice from '@/features/invoices/hooks/form/useConvertToInvoice';
import { useLocalSearchParams, useRouter } from 'expo-router';
import useRecord from '@/hooks/common/data/useRecord';
import useDeleteRecord from '@/hooks/common/data/useDeleteRecord';

const useExpenseDetails = () => {
  const router = useRouter();
  const { id, record } = useLocalSearchParams();
  const { payload, loading, reload } = useRecord<any>('/api/expenses', id, record, 'expense');
  const [showEdit, setShowEdit] = useState(false);
  const expense = payload?.expense;

  const handleBack = () => (router.canGoBack() ? router.back() : router.replace('/expenses' as any));

  const { remove } = useDeleteRecord('/api/expenses', handleBack);
  const handleDelete = () => remove(expense.id);

  const canConvert = !!expense?.billable && !expense?.invoiced && !!expense?.customerId;
  const { conversion, startConversion, closeConversion } = useConvertToInvoice();
  const handleConvert = () => startConversion('/api/expenses/invoice', { expenseIds: [expense.id] });

  const receiptUrl = expense?.attachment
    ? /^(https?:|data:)/i.test(expense.attachment)
      ? expense.attachment
      : `${IP}/${String(expense.attachment).replace(/^\//, '')}`
    : null;

  return { loading, reload, showEdit, setShowEdit, expense, handleBack, handleDelete, receiptUrl, canConvert, handleConvert, conversion, closeConversion };
};

export default useExpenseDetails;
