import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRecord } from '@/hooks/common/useRecord';
import { getStatusStyle } from '@/features/invoices/utils/invoiceStatus';
import { formatMoney, formatDate, formatDuration } from '@/lib/money';
import StandardModal from '@/components/ui/StandardModal';
import RecordDetails from '@/components/records/RecordDetails';
import type { DetailAction } from '@/types/components';
import TimeEntryForm from '@/features/time-tracking/components/TimeEntryForm';
import useDeleteRecord from '@/hooks/common/useDeleteRecord';

const TimeEntryDetails = () => {
  const router = useRouter();
  const { id, record } = useLocalSearchParams();
  const { payload, loading, reload } = useRecord<any>('/api/time-tracking', id, record, 'timeEntry');
  const [showEdit, setShowEdit] = useState(false);
  const entry = payload?.timeEntry;

  const handleBack = () => (router.canGoBack() ? router.back() : router.replace('/time-tracking' as any));

  const { remove } = useDeleteRecord('/api/time-tracking', handleBack);
  const handleDelete = () => remove(entry.id);

  if (!loading && !entry) return null;
  const locked = !!entry?.invoiced;

  const actions: DetailAction[] = [];
  if (!locked) actions.push({ label: 'Delete', icon: 'delete-outline', danger: true, onPress: handleDelete });

  return (
    <RecordDetails
      title={entry?.entryNumber || ''}
      loading={loading}
      onBack={handleBack}
      onEdit={locked ? undefined : () => setShowEdit(true)}
      actions={actions}
      stats={[
        { label: 'Duration', value: formatDuration(entry?.duration) },
        { label: 'Amount', value: formatMoney(entry?.amount, entry?.customer?.currency) },
      ]}
      icon="time-outline"
      name={entry?.project || entry?.description || entry?.entryNumber || ''}
      badge={entry ? { label: entry.status, ...getStatusStyle(entry.status) } : undefined}
      description={entry?.description}
      rows={[
        { label: 'Entry Number', value: entry?.entryNumber },
        { label: 'Date', value: formatDate(entry?.date) },
        { label: 'Start', value: entry?.startTime },
        { label: 'End', value: entry?.endTime },
        { label: 'Project', value: entry?.project },
        { label: 'Task', value: entry?.task?.name },
        { label: 'Customer', value: entry?.customer?.displayName || entry?.customer?.companyName },
        { label: 'Hourly Rate', value: formatMoney(entry?.hourlyRate, entry?.customer?.currency) },
        { label: 'Billable', value: entry?.billable ? 'Yes' : 'No' },
        { label: 'Invoice', value: entry?.invoice?.invoiceNumber },
      ]}
      modals={
        <StandardModal visible={showEdit} onClose={() => setShowEdit(false)}>
          <TimeEntryForm
            entry={entry}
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

export default TimeEntryDetails;
