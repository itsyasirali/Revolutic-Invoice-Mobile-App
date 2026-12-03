import React, { useState } from 'react';
import { Linking } from 'react-native';
import { IP } from '@/lib/IP';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRecord } from '@/hooks/common/useRecord';
import { getStatusStyle } from '@/features/invoices/utils/invoiceStatus';
import { formatMoney, formatDate } from '@/lib/money';
import StandardModal from '@/components/ui/StandardModal';
import RecordDetails from '@/components/records/RecordDetails';
import ExpenseForm from '@/features/expenses/components/ExpenseForm';
import useDeleteRecord from '@/hooks/common/useDeleteRecord';

const ExpenseDetails = () => {
  const router = useRouter();
  const { id, record } = useLocalSearchParams();
  const { payload, loading, reload } = useRecord<any>('/api/expenses', id, record, 'expense');
  const [showEdit, setShowEdit] = useState(false);
  const expense = payload?.expense;

  const handleBack = () => (router.canGoBack() ? router.back() : router.replace('/screens/Expenses' as any));

  const { remove } = useDeleteRecord('/api/expenses', handleBack);
  const handleDelete = () => remove(expense.id);

  const receiptUrl = expense?.attachment
    ? /^(https?:|data:)/i.test(expense.attachment)
      ? expense.attachment
      : `${IP}/${String(expense.attachment).replace(/^\//, '')}`
    : null;

  if (!loading && !expense) return null;
  const locked = !!expense?.invoiced;

  return (
    <RecordDetails
      title={expense?.expenseNumber || ''}
      loading={loading}
      onBack={handleBack}
      onEdit={locked ? undefined : () => setShowEdit(true)}
      actions={[
        ...(receiptUrl ? [{ label: 'View Receipt', icon: 'attach-file' as const, onPress: () => Linking.openURL(receiptUrl) }] : []),
        ...(locked ? [] : [{ label: 'Delete', icon: 'delete-outline' as const, danger: true, onPress: handleDelete }]),
      ]}
      stats={[
        { label: 'Total', value: formatMoney(expense?.total, expense?.currency) },
        { label: 'Date', value: formatDate(expense?.expenseDate) },
      ]}
      icon="wallet-outline"
      name={expense?.category?.name || expense?.expenseNumber || ''}
      badge={expense ? { label: expense.status, ...getStatusStyle(expense.status) } : undefined}
      description={expense?.description}
      rows={[
        { label: 'Expense Number', value: expense?.expenseNumber },
        { label: 'Category', value: expense?.category?.name },
        { label: 'Customer', value: expense?.customer?.displayName || expense?.customer?.companyName },
        { label: 'Amount', value: formatMoney(expense?.amount, expense?.currency) },
        { label: 'Tax', value: `${expense?.taxPercent ?? 0}% (${formatMoney(expense?.tax, expense?.currency)})` },
        { label: 'Total', value: formatMoney(expense?.total, expense?.currency) },
        { label: 'Billable', value: expense?.billable ? 'Yes' : 'No' },
        { label: 'Invoice', value: expense?.invoice?.invoiceNumber },
        { label: 'Receipt', value: receiptUrl ? 'Attached' : null },
      ]}
      modals={
        <StandardModal visible={showEdit} onClose={() => setShowEdit(false)}>
          <ExpenseForm
            expense={expense}
            onCancel={() => setShowEdit(false)}
            onSuccess={() => {
              setShowEdit(false);
              reload();
            }}
          />
        </StandardModal>
      }
    />
  );
};

export default ExpenseDetails;
