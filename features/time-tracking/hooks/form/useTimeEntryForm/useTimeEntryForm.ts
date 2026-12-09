import axios from '@/lib/api';
import { useState, useEffect } from 'react';
import useTimeEntrySave from '@/features/time-tracking/hooks/actions/useTimeEntrySave';
import showToast from '@/lib/utils/toast';
import useProjectOptions from '@/hooks/common/data/useLookups/useProjectOptions';
import type { DropdownOption } from '@/types/components/ui';
import type { TimeEntryFormProps } from '@/features/time-tracking/types/props';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';
import type { Task } from '@/features/projects/types/props';

const today = () => new Date().toISOString().slice(0, 10);

const useTimeEntryForm = ({ entry, preset, onSuccess }: Pick<TimeEntryFormProps, 'entry' | 'preset' | 'onSuccess'>) => {
  const isEditing = !!entry?.id;
  const { saveTimeEntry } = useTimeEntrySave();
  const { options: projectOptions, projects } = useProjectOptions();

  const [projectId, setProjectId] = useState<string | number>(entry?.projectId ?? preset?.projectId ?? '');
  const [taskId, setTaskId] = useState<string | number>(entry?.taskId ?? preset?.taskId ?? '');
  const [taskOptions, setTaskOptions] = useState<DropdownOption[]>([]);
  const [tasksLoaded, setTasksLoaded] = useState(false);
  const [startTime, setStartTime] = useState<string>(entry?.startTime || preset?.startTime || '');
  const [endTime, setEndTime] = useState<string>(entry?.endTime || preset?.endTime || '');
  const [date, setDate] = useState(String(entry?.date || preset?.date || today()).slice(0, 10));
  // null until typed: the rate then follows the selected project
  const [typedRate, setHourlyRate] = useState<string | null>(entry?.hourlyRate != null ? String(entry.hourlyRate) : null);
  const [billable, setBillable] = useState<boolean>(entry ? !!entry.billable : true);
  const [description, setDescription] = useState(entry?.description || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Tasks belong to the chosen project.
  useEffect(() => {
    setTasksLoaded(false);
    if (!projectId) {
      setTaskOptions([]);
      return;
    }
    axios
      .get(`/api/projects/${projectId}`)
      .then((r) => setTaskOptions((r.data?.tasks ?? []).map((t: Task) => ({ label: t.name, value: t.id }))))
      .catch(() => setTaskOptions([]))
      .finally(() => setTasksLoaded(true));
  }, [projectId]);

  const pickProject = (o: DropdownOption) => {
    setProjectId(o.value);
    setTaskId('');
    setHourlyRate(null);
  };

  const selectedProject = projects.find((x) => String(x.id) === String(projectId));
  const fixedPrice = selectedProject?.billingMethod === 'Fixed';
  const projectRate = Number(selectedProject?.hourlyRate);
  const hourlyRate = typedRate ?? (projectRate > 0 ? String(projectRate) : '');

  // "HH:mm" strings compare in time order
  const timeError = startTime && endTime && endTime <= startTime ? 'End time must be after start time' : '';

  const handleSave = async () => {
    if (!projectId) return setError('Select a project');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return setError('Select a date');
    if (!startTime || !endTime) return setError('Select the start and end time');
    if (timeError) return setError(timeError);

    setSaving(true);
    setError(null);
    try {
      const body = {
        date,
        startTime,
        endTime,
        projectId,
        taskId: taskId || null,
        hourlyRate: hourlyRate === '' ? undefined : Number(hourlyRate),
        billable,
        description,
      };
      await saveTimeEntry(isEditing ? entry.id : undefined, body);
      showToast('success', isEditing ? 'Time entry updated' : 'Time entry added');
      onSuccess();
    } catch (e) {
      setError(getErrorMessage(e, 'Failed to save time entry'));
    } finally {
      setSaving(false);
    }
  };

  return { isEditing, projectOptions, projectId, taskId, setTaskId, taskOptions, tasksLoaded, startTime, setStartTime, endTime, setEndTime, timeError, date, setDate, hourlyRate, setHourlyRate, fixedPrice, billable, setBillable, description, setDescription, saving, error, pickProject, handleSave };
};

export default useTimeEntryForm;
