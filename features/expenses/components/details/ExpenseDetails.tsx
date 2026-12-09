import getStatusStyle from '@/features/invoices/helpers/invoiceStatus/getStatusStyle';
import React from 'react';
import { Linking } from 'react-native';
import formatMoney from '@/lib/utils/money/formatMoney';
import formatDate from '@/lib/utils/money/formatDate';
import StandardModal from '@/components/ui/StandardModal';
import RecordDetails from '@/components/records/RecordDetails';
import ExpenseForm from '@/features/expenses/components/form/ExpenseForm';
import ConvertInvoiceModal from '@/features/invoices/components/form/ConvertInvoiceModal';
import useExpenseDetails from '@/features/expenses/hooks/details/useExpenseDetails';

const ExpenseDetails = () => {
  const { loading, reload, showEdit, setShowEdit, expense, handleBack, handleDelete, receiptUrl, canConvert, handleConvert, conversion, closeConversion } = useExpenseDetails();

  if (!loading && !expense) return null;
  const locked = !!expense?.invoiced;

  return (
    <RecordDetails
      title={expense?.expenseNumber || ''}
      loading={loading}
      onBack={handleBack}
      onEdit={locked ? undefined : () => setShowEdit(true)}
      actions={[
        ...(canConvert ? [{ label: 'Convert to Invoice', icon: 'receipt' as const, onPress: handleConvert }] : []),
        ...(receiptUrl ? [{ label: 'View Receipt', icon: 'attach-file' as const, onPress: () => Linking.openURL(receiptUrl) }] : []),
        ...(locked ? [] : [{ label: 'Delete', icon: 'delete-outline' as const, danger: true, onPress: handleDelete }]),
      ]}
      stats={[
        { label: 'Total', value: formatMoney(expense?.total, expense?.currency) },
        { label: 'Date', value: formatDate(expense?.expenseDate) },
      ]}
      icon="wallet-outline"
      name={expense?.category?.name || expense?.expenseNumber || ''}
      badge={expense ? { label: expense.status ?? '', ...getStatusStyle(expense.status) } : undefined}
      description={expense?.description}
      rows={[
        { label: 'Expense Number', value: expense?.expenseNumber },
        { label: 'Category', value: expense?.category?.name },
        { label: 'Customer', value: expense?.customer?.customerName || expense?.customer?.companyName },
        { label: 'Project', value: expense?.projectRef?.name },
        { label: 'Amount', value: formatMoney(expense?.amount, expense?.currency) },
        { label: 'Tax', value: `${expense?.taxPercent ?? 0}% (${formatMoney(expense?.tax, expense?.currency)})` },
        { label: 'Total', value: formatMoney(expense?.total, expense?.currency) },
        { label: 'Billable', value: expense?.billable ? 'Yes' : 'No' },
        { label: 'Invoice', value: expense?.invoice?.invoiceNumber },
        { label: 'Receipt', value: receiptUrl ? 'Attached' : null },
      ]}
      modals={
        <>
        <ConvertInvoiceModal conversion={conversion} onClose={closeConversion} onCreated={reload} />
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
        </>
      }
    />
  );
};

export default ExpenseDetails;
