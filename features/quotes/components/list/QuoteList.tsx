import useSelection from '@/hooks/common/ui/useSelection';
import SelectionBar from '@/components/records/SelectionBar';
import { selectable } from '@/components/records/Selectable';
import axios from '@/lib/api';
import React from 'react';
import { useRouter } from 'expo-router';
import useQuoteList from '@/features/quotes/hooks/list/useQuoteList';
import getStatusStyle from '@/features/invoices/helpers/invoiceStatus/getStatusStyle';
import formatMoney from '@/lib/utils/money/formatMoney';
import formatDate from '@/lib/utils/money/formatDate';
import StandardModal from '@/components/ui/StandardModal';
import RecordList from '@/components/records/RecordList/RecordList';
import RecordCard from '@/components/records/RecordList/RecordCard';
import QuoteForm from '@/features/quotes/components/form/QuoteForm';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'draft', label: 'Draft' },
  { key: 'sent', label: 'Sent' },
  { key: 'accepted', label: 'Accepted' },
  { key: 'declined', label: 'Declined' },
  { key: 'expired', label: 'Expired' },
  { key: 'converted', label: 'Converted' },
];

const QuoteList = () => {
  const router = useRouter();
  const { showAdd, setShowAdd, list, rows, menu } = useQuoteList();
  const selection = useSelection();

  return (
    <RecordList
      title="Quotes"
      emptyIcon="description"
      emptyText={`No ${list.filter === 'all' ? '' : list.filter} quotes found`}
      searchPlaceholder="Search quotes..."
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
      header={<SelectionBar selection={selection} onDone={list.reload} actions={[{ label: 'Delete', danger: true, run: (ids) => axios.delete('/api/quotes/batch-delete', { data: { quotes: ids } }) }]} />}
      keyOf={(q) => String(q.id)}
      renderItem={selectable(selection, (q) => {
        const name = q.customer?.customerName || q.customer?.companyName || 'Customer';
        return (
          <RecordCard
            onPress={() => router.push({ pathname: '/quotes/[id]' as any, params: { id: String(q.id), record: JSON.stringify(q) } })}
            initial={name[0]?.toUpperCase() || 'Q'}
            title={name}
            subtitle={q.quoteNumber}
            badge={{ label: q.status, ...getStatusStyle(q.status) }}
            stats={[
              { label: 'Expires', value: formatDate(q.expiryDate) },
              { label: 'Total', value: formatMoney(q.total, q.currency) },
            ]}
          />
        );
      })}
    >
      <StandardModal visible={showAdd} onClose={() => setShowAdd(false)}>
        <QuoteForm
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

export default QuoteList;
