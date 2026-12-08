import useSelection from '@/hooks/common/ui/useSelection';
import SelectionBar from '@/components/records/SelectionBar';
import Selectable from '@/components/records/Selectable';
import axios from '@/lib/api';
import ConvertInvoiceModal from '@/features/invoices/components/form/ConvertInvoiceModal';
import useConvertToInvoice from '@/features/invoices/hooks/form/useConvertToInvoice';
import React from 'react';
import { useRouter } from 'expo-router';
import useExpenseList from '@/features/expenses/hooks/list/useExpenseList';
import getStatusStyle from '@/features/invoices/helpers/invoiceStatus/getStatusStyle';
import formatMoney from '@/lib/utils/money/formatMoney';
import formatDate from '@/lib/utils/money/formatDate';
import StandardModal from '@/components/ui/StandardModal';
import RecordList from '@/components/records/RecordList/RecordList';
import RecordCard from '@/components/records/RecordList/RecordCard';
import ExpenseForm from '@/features/expenses/components/form/ExpenseForm';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'unbilled', label: 'Unbilled' },
  { key: 'invoiced', label: 'Invoiced' },
  { key: 'non-billable', label: 'Non-Billable' },
];

const ExpenseList = () => {
  const router = useRouter();
  const { showAdd, setShowAdd, list, rows, menu } = useExpenseList();
  const selection = useSelection();
  const { conversion, startConversion, closeConversion } = useConvertToInvoice();

  const cannotConvert = (ids: number[]) => {
    const picked = rows.filter((e: any) => ids.includes(Number(e.id)));
    if (picked.some((e: any) => e.invoiced)) return 'Already invoiced expenses cannot be billed again';
    if (picked.some((e: any) => !e.billable)) return 'Only billable expenses can be invoiced';
    if (picked.some((e: any) => !e.customerId)) return 'A customer is required to create an invoice';
    if (new Set(picked.map((e: any) => e.customerId)).size > 1) return 'Select expenses of a single customer';
    if (new Set(picked.map((e: any) => e.currency)).size > 1) return 'Select expenses with the same currency';
    return '';
  };

  return (
    <RecordList
      title="Expenses"
      emptyIcon="receipt-long"
      emptyText={`No ${list.filter === 'all' ? '' : list.filter} expenses found`}
      searchPlaceholder="Search expenses..."
      data={rows}
      loading={list.loading}
      refreshing={list.refreshing}
      onRefresh={list.refresh}
      search={list.search}
      onSearch={list.setSearch}
      filters={FILTERS}
      filter={list.filter}
      onFilter={list.setFilter}
      onAdd={() => setShowAdd(true)}
      menu={menu}
      header={
        <SelectionBar
          selection={selection}
          onDone={list.reload}
          actions={[
            { label: 'Convert to Invoice', blocked: cannotConvert, run: (ids) => startConversion('/api/expenses/invoice', { expenseIds: ids }) },
            { label: 'Delete', danger: true, run: (ids) => axios.delete('/api/expenses/batch-delete', { data: { expenses: ids } }) },
          ]}
        />
      }
      keyOf={(e) => String(e.id)}
      renderItem={(e) => (
        <Selectable selection={selection} id={e.id}>
        <RecordCard
          onPress={() => router.push({ pathname: '/expenses/[id]' as any, params: { id: String(e.id), record: JSON.stringify(e) } })}
          initial={(e.category?.name?.[0] || 'E').toUpperCase()}
          title={e.category?.name || e.expenseNumber}
          subtitle={[e.expenseNumber, e.description].filter(Boolean).join(' • ')}
          badge={{ label: e.status, ...getStatusStyle(e.status) }}
          stats={[
            { label: 'Date', value: formatDate(e.expenseDate) },
            { label: 'Total', value: formatMoney(e.total, e.currency) },
          ]}
        />
        </Selectable>
      )}
    >
      <ConvertInvoiceModal conversion={conversion} onClose={closeConversion} onCreated={list.reload} />
      <StandardModal visible={showAdd} onClose={() => setShowAdd(false)}>
        <ExpenseForm
          onCancel={() => setShowAdd(false)}
          onSuccess={() => {
            setShowAdd(false);
            list.reload();
          }}
        />
      </StandardModal>
    </RecordList>
  );
};

export default ExpenseList;
