import useSelection from '@/hooks/common/ui/useSelection';
import SelectionBar from '@/components/records/SelectionBar';
import Selectable from '@/components/records/Selectable';
import TimerPanel from '@/features/time-tracking/components/timer/TimerPanel';
import axios from '@/lib/api';
import React from 'react';
import { useRouter } from 'expo-router';
import useTimeEntryList from '@/features/time-tracking/hooks/list/useTimeEntryList';
import getStatusStyle from '@/features/invoices/helpers/invoiceStatus/getStatusStyle';
import formatMoney from '@/lib/utils/money/formatMoney';
import formatDate from '@/lib/utils/money/formatDate';
import formatDuration from '@/lib/utils/money/formatDuration';
import StandardModal from '@/components/ui/StandardModal';
import RecordList from '@/components/records/RecordList/RecordList';
import RecordCard from '@/components/records/RecordList/RecordCard';
import TimeEntryForm from '@/features/time-tracking/components/form/TimeEntryForm';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'unbilled', label: 'Unbilled' },
  { key: 'invoiced', label: 'Invoiced' },
  { key: 'non-billable', label: 'Non-Billable' },
];

const TimeEntryList = () => {
  const router = useRouter();
  const { showAdd, setShowAdd, list, rows, menu } = useTimeEntryList();

  const close = () => setShowAdd(false);
  const selection = useSelection();

  return (
    <RecordList
      title="Time Tracking"
      emptyIcon="schedule"
      emptyText={`No ${list.filter === 'all' ? '' : list.filter} time entries found`}
      searchPlaceholder="Search time entries..."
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
        <>
          <TimerPanel onSaved={list.reload} />
          <SelectionBar
            selection={selection}
            onDone={list.reload}
            actions={[{ label: 'Delete', danger: true, run: (ids) => axios.delete('/api/time-tracking/batch-delete', { data: { timeEntries: ids } }) }]}
          />
        </>
      }
      keyOf={(t) => String(t.id)}
      renderItem={(t) => (
        <Selectable selection={selection} id={t.id}>
        <RecordCard
          onPress={() => router.push({ pathname: '/time-tracking/[id]' as any, params: { id: String(t.id), record: JSON.stringify(t) } })}
          initial={(t.project?.[0] || t.customer?.customerName?.[0] || 'T').toUpperCase()}
          title={t.project || t.description || t.entryNumber}
          subtitle={[t.entryNumber, formatDate(t.date), t.customer?.customerName].filter(Boolean).join(' • ')}
          badge={{ label: t.status, ...getStatusStyle(t.status) }}
          stats={[
            { label: 'Duration', value: formatDuration(t.duration) },
            { label: 'Amount', value: formatMoney(t.amount, t.customer?.currency) },
          ]}
        />
        </Selectable>
      )}
    >
      <StandardModal visible={showAdd} onClose={close}>
        <TimeEntryForm
          onCancel={close}
          onSuccess={() => {
            close();
            list.reload();
          }}
        />
      </StandardModal>
    </RecordList>
  );
};

export default TimeEntryList;
