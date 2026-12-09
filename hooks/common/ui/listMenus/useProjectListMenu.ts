import useListMenu from '@/hooks/common/ui/useListMenu';
import type { SortField } from '@/types/lib';
import type { Project } from '@/features/projects/types/models';
import { time, customerLabel } from './shared';

/* projects */
const projectSort: SortField<Project>[] = [
  { label: 'Project Name', value: 'name', get: (p) => p.name },
  { label: 'Project Code', value: 'code', get: (p) => p.projectNumber },
  { label: 'Customer Name', value: 'customer', get: (p) => customerLabel(p.customer) },
  { label: 'Created Time', value: 'created', get: (p) => time(p.createdAt) },
];

const useProjectListMenu = (rows: Project[]) => useListMenu({ rows, sortFields: projectSort });

export default useProjectListMenu;
