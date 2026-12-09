import { useState } from 'react';
import useProjectActions from '@/features/projects/hooks/actions/useProjectActions';
import showToast from '@/lib/utils/toast';
import useCustomerOptions from '@/hooks/common/data/useLookups/useCustomerOptions';
import type { ProjectFormProps } from '@/features/projects/types/props';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';

const useProjectForm = ({ project, onSuccess }: Pick<ProjectFormProps, 'project' | 'onSuccess'>) => {
  const isEditing = !!project?.id;
  const { createProject, updateProject } = useProjectActions();
  const { options } = useCustomerOptions();
  const [name, setName] = useState(project?.name || '');
  const [description, setDescription] = useState(project?.description || '');
  const [customerId, setCustomerId] = useState<string | number>(project?.customerId ?? '');
  const [billingMethod, setBillingMethod] = useState<string>(project?.billingMethod || 'Hourly');
  const [hourlyRate, setHourlyRate] = useState(String(project?.hourlyRate ?? ''));
  const [fixedAmount, setFixedAmount] = useState(String(project?.fixedAmount ?? ''));
  const [startDate, setStartDate] = useState(project?.startDate ? String(project.startDate).slice(0, 10) : '');
  const [endDate, setEndDate] = useState(project?.endDate ? String(project.endDate).slice(0, 10) : '');
  const [tasks, setTasks] = useState([{ name: '', description: '', billable: true }]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!name.trim()) return setError('Project name is required');
    if (!customerId) return setError('Select a customer');
    if (startDate && endDate && endDate < startDate) return setError('End date cannot be before the start date');
    setSaving(true);
    setError(null);
    try {
      const body = {
        name: name.trim(),
        description,
        customerId: Number(customerId),
        billingMethod,
        hourlyRate: Number(hourlyRate) || 0,
        fixedAmount: Number(fixedAmount) || 0,
        startDate: startDate || null,
        endDate: endDate || null,
      };
      if (isEditing) await updateProject(project.id, body);
      else await createProject({ ...body, tasks: tasks.filter((t) => t.name.trim()) });
      showToast('success', isEditing ? 'Project updated' : 'Project created');
      onSuccess();
    } catch (e) {
      setError(getErrorMessage(e, 'Failed to save project'));
    } finally {
      setSaving(false);
    }
  };

  return { isEditing, options, name, setName, description, setDescription, customerId, setCustomerId, billingMethod, setBillingMethod, hourlyRate, setHourlyRate, fixedAmount, setFixedAmount, startDate, setStartDate, endDate, setEndDate, tasks, setTasks, saving, error, handleSave };
};

export default useProjectForm;
