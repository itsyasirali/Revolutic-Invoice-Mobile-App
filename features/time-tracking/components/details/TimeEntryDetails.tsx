import getStatusStyle from '@/features/invoices/helpers/invoiceStatus/getStatusStyle';
import formatMoney from '@/lib/utils/money/formatMoney';
import formatDate from '@/lib/utils/money/formatDate';
import formatDuration from '@/lib/utils/money/formatDuration';
import StandardModal from '@/components/ui/StandardModal';
import RecordDetails from '@/components/records/RecordDetails';
import type { DetailAction } from '@/types/components/records';
import TimeEntryForm from '@/features/time-tracking/components/form/TimeEntryForm';
import useTimeEntryDetails from '@/features/time-tracking/hooks/details/useTimeEntryDetails';

const TimeEntryDetails = () => {
  const { loading, reload, showEdit, setShowEdit, entry, handleBack, handleDelete } = useTimeEntryDetails();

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
        { label: 'Duration', value: formatDuration(Number(entry?.duration)) },
        { label: 'Amount', value: formatMoney(entry?.amount, entry?.customer?.currency) },
      ]}
      icon="time-outline"
      name={entry?.project || entry?.description || entry?.entryNumber || ''}
      badge={entry ? { label: entry.status ?? '', ...getStatusStyle(entry.status) } : undefined}
      description={entry?.description}
      rows={[
        { label: 'Entry Number', value: entry?.entryNumber },
        { label: 'Date', value: formatDate(entry?.date) },
        { label: 'Start', value: entry?.startTime },
        { label: 'End', value: entry?.endTime },
        { label: 'Project', value: entry?.project },
        { label: 'Task', value: entry?.task?.name },
        { label: 'Customer', value: entry?.customer?.customerName || entry?.customer?.companyName },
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
