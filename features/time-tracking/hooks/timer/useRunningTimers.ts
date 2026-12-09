import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from '@/lib/api';
import showToast from '@/lib/utils/toast';
import useProjectOptions from '@/hooks/common/data/useLookups/useProjectOptions';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';

interface RunningTimer {
  projectId: number;
  startedAt: number;
  accumulatedMs: number;
  runningSince: number | null;
}

const KEY = 'invoicesmarty:time-tracking:timers';
const pad = (n: number) => String(n).padStart(2, '0');
const elapsed = (t: RunningTimer, now: number) => t.accumulatedMs + (t.runningSince ? Math.max(0, now - t.runningSince) : 0);
const clock = (ms: number) => {
  const s = Math.floor(ms / 1000);
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
};

/** One timer per project, several at once, like the web. Stopping saves a time entry. */
const useRunningTimers = (onSaved: () => unknown) => {
  const { projects, options } = useProjectOptions();
  const [timers, setTimers] = useState<RunningTimer[]>([]);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => raw && setTimers(JSON.parse(raw)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!timers.some((t) => t.runningSince)) return;
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [timers]);

  const update = (change: (list: RunningTimer[]) => RunningTimer[]) => {
    setNow(Date.now());
    setTimers((list) => {
      const next = change(list);
      AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  };
  const patch = (projectId: number, change: (t: RunningTimer) => RunningTimer) =>
    update((list) => list.map((t) => (t.projectId === projectId ? change(t) : t)));
  const pause = (id: number) => patch(id, (t) => ({ ...t, accumulatedMs: elapsed(t, Date.now()), runningSince: null }));

  const start = (projectId: number) => {
    const t = Date.now();
    update((list) => [{ projectId, startedAt: t, accumulatedMs: 0, runningSince: t }, ...list]);
  };

  const stop = async (timer: RunningTimer) => {
    pause(timer.projectId);
    const minutes = Math.round(elapsed(timer, Date.now()) / 60000);
    if (minutes < 1) return Alert.alert('Timer too short', 'Run the timer for at least one minute before stopping.');
    const project = projects.find((p) => Number(p.id) === timer.projectId);
    const from = new Date(timer.startedAt);
    const to = new Date(timer.startedAt + minutes * 60000);
    try {
      await axios.post('/api/time-tracking', {
        projectId: timer.projectId,
        // Fixed-price time is covered by the project fee
        billable: project?.billingMethod !== 'Fixed',
        date: `${from.getFullYear()}-${pad(from.getMonth() + 1)}-${pad(from.getDate())}`,
        startTime: `${pad(from.getHours())}:${pad(from.getMinutes())}`,
        endTime: `${pad(to.getHours())}:${pad(to.getMinutes())}`,
      });
      update((list) => list.filter((t) => t.projectId !== timer.projectId));
      showToast('success', 'Time entry saved');
      onSaved();
    } catch (e) {
      Alert.alert('Error', getErrorMessage(e, 'Failed to save the time entry'));
    }
  };

  return {
    options: options.filter((o) => !timers.some((t) => t.projectId === Number(o.value))),
    // Timers of projects outside the active organization stay stored but hidden
    running: timers.flatMap((t) => {
      const project = projects.find((p) => Number(p.id) === t.projectId);
      return project ? [{ ...t, name: project.name as string, display: clock(elapsed(t, now)) }] : [];
    }),
    start,
    stop,
    pause,
    resume: (id: number) => patch(id, (t) => ({ ...t, runningSince: Date.now() })),
  };
};

export default useRunningTimers;
