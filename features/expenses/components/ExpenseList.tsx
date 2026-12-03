import React, { useCallback, useState } from 'react';
import { useRouter, useFocusEffect } from 'expo-router';
import { useRecordList } from '@/hooks/common/useRecordList';
import { getStatusStyle } from '@/features/invoices/utils/invoiceStatus';
import { formatMoney, formatDate } from '@/lib/money';
import StandardModal from '@/components/ui/StandardModal';
import { useExpenseListMenu } from '@/hooks/common/listMenus';
import { RecordList, RecordCard } from '@/components/records/RecordList';
import ExpenseForm from '@/features/expenses/components/ExpenseForm';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'unbilled', label: 'Unbilled' },
  { key: 'invoiced', label: 'Invoiced' },
  { key: 'non-billable', label: 'Non-Billable' },
];

const ExpenseList = () => {
  const router = useRouter();
  const [showAdd, setShowAdd] = useState(false);
  const list = useRecordList<any>({
    url: '/api/expenses',
    listKey: 'expenses',
    searchText: (e) =>
      `${e.expenseNumber} ${e.description || ''} ${e.category?.name || ''} ${e.customer?.displayName || ''}`,
    matchFilter: (e, f) => String(e.status || '').toLowerCase() === f,
  });

  const { rows, menu } = useExpenseListMenu(list.visible, list.refresh);

  useFocusEffect(
    useCallback(() => {
      list.reload();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  );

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
          onPress={() => router.push({ pathname: '/screens/Expenses/details' as any, params: { id: String(e.id), record: JSON.stringify(e) } })}
          initial={(e.category?.name?.[0] || 'E').toUpperCase()}
          title={e.category?.name || e.expenseNumber}
          subtitle={[e.expenseNumber, e.description].filter(Boolean).join(' • ')}
          badge={{ label: e.status, ...getStatusStyle(e.status) }}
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
