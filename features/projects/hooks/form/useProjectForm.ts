import { useState } from 'react';
import useProjectActions from '@/features/projects/hooks/actions/useProjectActions';
import showToast from '@/lib/utils/toast';
import useCustomerOptions from '@/hooks/common/data/useLookups/useCustomerOptions';
import type { ProjectFormProps } from '@/features/projects/types/props';

const useProjectForm = ({ project, onSuccess }: Pick<ProjectFormProps, 'project' | 'onSuccess'>) => {
  const isEditing = !!project?.id;
  const { createProject, updateProject } = useProjectActions();
  const { options } = useCustomerOptions();
  const [name, setName] = useState(project?.name || '');
  const [description, setDescription] = useState(project?.description || '');
  const [customerId, setCustomerId] = useState<string | number>(project?.customerId ?? '');
  const [status, setStatus] = useState<string>(project?.status || 'Active');
  const [billingMethod, setBillingMethod] = useState<string>(project?.billingMethod || 'Hourly');
  const [hourlyRate, setHourlyRate] = useState(String(project?.hourlyRate ?? ''));
  const [fixedAmount, setFixedAmount] = useState(String(project?.fixedAmount ?? ''));
  const [tasks, setTasks] = useState([{ name: '', description: '', billable: true }]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!name.trim()) return setError('Project name is required');
    if (!customerId) return setError('Select a customer');
    setSaving(true);
    setError(null);
    try {
      const body = {
        name: name.trim(),
        description,
        customerId: Number(customerId),
        status,
        billingMethod,
        hourlyRate: Number(hourlyRate) || 0,
        fixedAmount: Number(fixedAmount) || 0,
      };
      if (isEditing) await updateProject(project.id, body);
      else await createProject({ ...body, tasks: tasks.filter((t) => t.name.trim()) });
      showToast('success', isEditing ? 'Project updated' : 'Project created');
      onSuccess();
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Failed to save project');
    } finally {
      setSaving(false);
    }
  };

  return { isEditing, options, name, setName, description, setDescription, customerId, setCustomerId, status, setStatus, billingMethod, setBillingMethod, hourlyRate, setHourlyRate, fixedAmount, setFixedAmount, tasks, setTasks, saving, error, handleSave };
};

export default useProjectForm;
