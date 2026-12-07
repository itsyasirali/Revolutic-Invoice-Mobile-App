import axios from '@/lib/api';
import { useState, useEffect } from 'react';
import useTimeEntrySave from '@/features/time-tracking/hooks/actions/useTimeEntrySave';
import showToast from '@/lib/utils/toast';
import useProjectOptions from '@/hooks/common/data/useLookups/useProjectOptions';
import type { DropdownOption } from '@/types/components/ui';
import type { TimeEntryFormProps } from '@/features/time-tracking/types/props';
import parseHours from './parseHours';

const today = () => new Date().toISOString().slice(0, 10);

const pad = (n: number) => String(n).padStart(2, '0');

const toHHMM = (minutes: number) => `${pad(Math.floor(minutes / 60) % 24)}:${pad(minutes % 60)}`;

const toMinutes = (hhmm?: string) => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm ?? ''));
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
};

/** Minutes between two HH:mm times (an earlier end means it crossed midnight), like the server. */
const minutesBetween = (start?: string, end?: string) => {
  const s = toMinutes(start);
  const e = toMinutes(end);
  if (s === null || e === null || s === e) return null;
  return e > s ? e - s : e + 1440 - s;
};

const formatHours = (minutes: number | null) => (minutes ? `${Math.floor(minutes / 60)}:${pad(minutes % 60)}` : '');

const useTimeEntryForm = ({ entry, preset, onSuccess }: Pick<TimeEntryFormProps, 'entry' | 'preset' | 'onSuccess'>) => {
  const isEditing = !!entry?.id;
  const { saveTimeEntry } = useTimeEntrySave();
  const { options: projectOptions, projects } = useProjectOptions();

  // Times the entry already has (existing entry or a stopped timer), kept unless the hours change.
  const baseStart: string | undefined = entry?.startTime || preset?.startTime;
  const baseEnd: string | undefined = entry?.endTime || preset?.endTime;
  const baseMinutes = entry?.duration ? Number(entry.duration) : minutesBetween(baseStart, baseEnd);

  const [projectId, setProjectId] = useState<string | number>(entry?.projectId ?? preset?.projectId ?? '');
  const [taskId, setTaskId] = useState<string | number>(entry?.taskId ?? preset?.taskId ?? '');
  const [taskOptions, setTaskOptions] = useState<DropdownOption[]>([]);
  const [tasksLoaded, setTasksLoaded] = useState(false);
  const [hours, setHours] = useState(formatHours(baseMinutes));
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
      .then((r) => setTaskOptions((r.data?.tasks ?? []).map((t: any) => ({ label: t.name, value: t.id }))))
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

  const handleSave = async () => {
    if (!projectId) return setError('Select a project');
    if (tasksLoaded && taskOptions.length > 0 && !taskId) return setError('Select a task');
    const minutes = parseHours(hours);
    if (minutes === null) return setError('Enter the hours, e.g. 1.5 or 1:30 (up to 23:59)');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return setError('Date must be YYYY-MM-DD');

    // The server stores start and end times. Keep the real ones when the hours are
    // unchanged; otherwise start at 09:00 (or midnight if that would run past 24:00).
    let startTime = baseStart;
    let endTime = baseEnd;
    if (!startTime || !endTime || minutes !== baseMinutes) {
      const startMin = 9 * 60 + minutes < 1440 ? 9 * 60 : 0;
      startTime = toHHMM(startMin);
      endTime = toHHMM(startMin + minutes);
    }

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
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Failed to save time entry');
    } finally {
      setSaving(false);
    }
  };

  return { isEditing, projectOptions, projectId, taskId, setTaskId, taskOptions, tasksLoaded, hours, setHours, date, setDate, hourlyRate, setHourlyRate, fixedPrice, billable, setBillable, description, setDescription, saving, error, pickProject, handleSave };
};

export default useTimeEntryForm;
