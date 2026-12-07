import { useEffect, useMemo, useState } from 'react';
import axios from '@/lib/api';
import type { DropdownOption } from '@/types/components/ui';

/** Projects as dropdown options (for expenses). */
const useProjectOptions = () => {
  const [projects, setProjects] = useState<any[]>([]);
  useEffect(() => {
    axios
      .get('/api/projects')
      .then((r) => setProjects(r.data?.projects ?? []))
      .catch(() => setProjects([]));
  }, []);
  const options: DropdownOption[] = useMemo(
    () =>
      projects.map((p) => ({
        label: p.name,
        value: p.id,
        sublabel: [p.projectNumber, p.customer?.customerName || p.customer?.companyName].filter(Boolean).join(' • ') || undefined,
      })),
    [projects]
  );
  return { projects, options };
};

export default useProjectOptions;
