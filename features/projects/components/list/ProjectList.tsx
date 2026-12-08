import useSelection from '@/hooks/common/ui/useSelection';
import SelectionBar from '@/components/records/SelectionBar';
import { selectable } from '@/components/records/Selectable';
import deleteEach from '@/lib/utils/deleteEach';
import React from 'react';
import { useRouter } from 'expo-router';
import useProjectList from '@/features/projects/hooks/list/useProjectList';
import formatMoney from '@/lib/utils/money/formatMoney';
import StandardModal from '@/components/ui/StandardModal';
import RecordList from '@/components/records/RecordList/RecordList';
import RecordCard from '@/components/records/RecordList/RecordCard';
import ProjectForm from '@/features/projects/components/form/ProjectForm';

const ProjectList = () => {
  const router = useRouter();
  const { showAdd, setShowAdd, list, rows, menu } = useProjectList();
  const selection = useSelection();

  return (
    <RecordList
      title="Projects"
      emptyIcon="work-outline"
      emptyText="No projects found"
      searchPlaceholder="Search projects..."
      data={rows}
      loading={list.loading}
      refreshing={list.refreshing}
      onRefresh={list.refresh}
      search={list.search}
      onSearch={list.setSearch}
      onAdd={() => setShowAdd(true)}
      menu={menu}
      header={<SelectionBar selection={selection} onDone={list.reload} actions={[{ label: 'Delete', danger: true, run: (ids) => deleteEach('/api/projects', ids) }]} />}
      keyOf={(p) => String(p.id)}
      renderItem={selectable(selection, (p) => {
        const rate = p.billingMethod === 'Fixed' ? p.fixedAmount : p.hourlyRate;
        return (
          <RecordCard
            onPress={() => router.push({ pathname: '/projects/[id]' as any, params: { id: String(p.id), record: JSON.stringify(p) } })}
            initial={(p.name?.[0] || 'P').toUpperCase()}
            title={p.name}
            subtitle={[p.projectNumber, p.customer?.customerName || p.customer?.companyName].filter(Boolean).join(' • ')}
            stats={[
              { label: p.billingMethod === 'Fixed' ? 'Fixed' : 'Hourly Rate', value: formatMoney(rate, p.currency) },
              { label: 'Unbilled', value: formatMoney(p.stats?.unbilledTimeAmount, p.currency) },
            ]}
          />
        );
      })}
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
