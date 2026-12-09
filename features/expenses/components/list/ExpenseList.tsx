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
      keyOf={(e) => String(e.id)}
      renderItem={(e) => (
        <RecordCard
          onPress={() => router.push({ pathname: '/expenses/[id]', params: { id: String(e.id), record: JSON.stringify(e) } })}
          initial={(e.category?.name?.[0] || 'E').toUpperCase()}
          title={e.category?.name || e.expenseNumber || ''}
          subtitle={[e.expenseNumber, e.description].filter(Boolean).join(' • ')}
          badge={{ label: e.status ?? '', ...getStatusStyle(e.status) }}
          stats={[
            { label: 'Date', value: formatDate(e.expenseDate) },
            { label: 'Total', value: formatMoney(e.total, e.currency) },
          ]}
        />
      )}
    >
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
