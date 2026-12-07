import React from 'react';
import getStatusStyle from '@/features/invoices/helpers/invoiceStatus/getStatusStyle';
import formatMoney from '@/lib/utils/money/formatMoney';
import formatDate from '@/lib/utils/money/formatDate';
import StandardModal from '@/components/ui/StandardModal';
import RecordDetails from '@/components/records/RecordDetails';
import ProjectForm from '@/features/projects/components/form/ProjectForm';
import ProjectTasks from '@/features/projects/components/details/ProjectTasks';
import TimeEntryForm from '@/features/time-tracking/components/form/TimeEntryForm';
import useProjectDetails from '@/features/projects/hooks/details/useProjectDetails';

const hours = (minutes?: number) => `${((minutes || 0) / 60).toFixed(1)} h`;

const ProjectDetails = () => {
  const { setPayload, loading, reload, showEdit, setShowEdit, timePreset, setTimePreset, project, tasks, handleBack, syncStatus, handleSetStatus, handleDelete } = useProjectDetails();

  if (!loading && !project) return null;
  const st = getStatusStyle(project?.status);
  const stats = project?.stats || {};
  const rate = project?.billingMethod === 'Fixed' ? project?.fixedAmount : project?.hourlyRate;

  return (
    <RecordDetails
      title={project?.name || ''}
      loading={loading}
      onBack={handleBack}
      onEdit={() => setShowEdit(true)}
      actions={[
        project?.status === 'Completed'
          ? { label: 'Reopen Project', icon: 'refresh' as const, onPress: () => handleSetStatus('Active') }
          : { label: 'Mark as Completed', icon: 'check-circle-outline' as const, onPress: () => handleSetStatus('Completed') },
        { label: 'Delete', icon: 'delete-outline' as const, danger: true, onPress: handleDelete },
      ]}
      stats={[
        { label: project?.billingMethod === 'Fixed' ? 'Fixed Amount' : 'Hourly Rate', value: formatMoney(rate, project?.currency) },
        { label: 'Logged', value: hours(stats.loggedMinutes) },
      ]}
      icon="briefcase-outline"
      name={project?.name || ''}
      badge={project ? { label: project.status, ...st } : undefined}
      description={project?.description}
      extra={
        project ? (
          <>
            <ProjectTasks
              projectId={project.id}
              tasks={tasks}
              onTasks={(update) => setPayload((p: any) => (p ? { ...p, tasks: update(p.tasks ?? []) } : p))}
              timerEnabled={project.billingMethod === 'Hourly' && project.status !== 'Completed'}
              onTimerStop={(task, preset) => setTimePreset({ ...preset, taskId: task.id })}
              onTasksChanged={syncStatus}
            />
          </>
        ) : null
      }
      rows={[
        { label: 'Project Number', value: project?.projectNumber },
        { label: 'Customer', value: project?.customer?.customerName || project?.customer?.companyName },
        { label: 'Status', value: project?.status },
        { label: 'Billing Method', value: project?.billingMethod },
        { label: 'Hourly Rate', value: formatMoney(project?.hourlyRate, project?.currency) },
        { label: 'Fixed Amount', value: formatMoney(project?.fixedAmount, project?.currency) },
        { label: 'Billable Time', value: hours(stats.billableMinutes) },
        { label: 'Non-Billable Time', value: hours(stats.nonBillableMinutes) },
        { label: 'Unbilled Time', value: formatMoney(stats.unbilledTimeAmount, project?.currency) },
        { label: 'Invoiced Time', value: formatMoney(stats.invoicedTimeAmount, project?.currency) },
        { label: 'Expenses', value: formatMoney(stats.expenseTotal, project?.currency) },
        { label: 'Start Date', value: formatDate(project?.startDate) },
        { label: 'End Date', value: formatDate(project?.endDate) },
      ]}
      modals={
        <>
        <StandardModal visible={!!timePreset} onClose={() => setTimePreset(null)}>
          <TimeEntryForm
            preset={timePreset ? { ...timePreset, projectId: project?.id } : null}
            onCancel={() => setTimePreset(null)}
            onSuccess={() => {
              setTimePreset(null);
              reload();
            }}
          />
        </StandardModal>
        <StandardModal visible={showEdit} onClose={() => setShowEdit(false)}>
          <ProjectForm
            project={project}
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

export default ProjectDetails;
