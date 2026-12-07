import React from 'react';
import { useRouter } from 'expo-router';
import useProjectList from '@/features/projects/hooks/list/useProjectList';
import getStatusStyle from '@/features/invoices/helpers/invoiceStatus/getStatusStyle';
import formatMoney from '@/lib/utils/money/formatMoney';
import StandardModal from '@/components/ui/StandardModal';
import RecordList from '@/components/records/RecordList/RecordList';
import RecordCard from '@/components/records/RecordList/RecordCard';
import ProjectForm from '@/features/projects/components/form/ProjectForm';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'on hold', label: 'On Hold' },
  { key: 'completed', label: 'Completed' },
];

const ProjectList = () => {
  const router = useRouter();
  const { showAdd, setShowAdd, list, rows, menu } = useProjectList();

  return (
    <RecordList
      title="Projects"
      emptyIcon="work-outline"
      emptyText={`No ${list.filter === 'all' ? '' : list.filter} projects found`}
      searchPlaceholder="Search projects..."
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
      keyOf={(p) => String(p.id)}
      renderItem={(p) => {
        const st = getStatusStyle(p.status);
        const rate = p.billingMethod === 'Fixed' ? p.fixedAmount : p.hourlyRate;
        return (
          <RecordCard
            onPress={() => router.push({ pathname: '/projects/[id]' as any, params: { id: String(p.id), record: JSON.stringify(p) } })}
            initial={(p.name?.[0] || 'P').toUpperCase()}
            title={p.name}
            subtitle={[p.projectNumber, p.customer?.customerName || p.customer?.companyName].filter(Boolean).join(' • ')}
            badge={{ label: p.status, ...st }}
            stats={[
              { label: p.billingMethod === 'Fixed' ? 'Fixed' : 'Hourly Rate', value: formatMoney(rate, p.currency) },
              { label: 'Unbilled', value: formatMoney(p.stats?.unbilledTimeAmount, p.currency) },
            ]}
          />
        );
      }}
    >
      <StandardModal visible={showAdd} onClose={() => setShowAdd(false)}>
        <ProjectForm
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

export default ProjectList;
