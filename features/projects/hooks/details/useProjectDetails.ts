import { useState } from 'react';
import { Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import useProjectActions from '@/features/projects/hooks/actions/useProjectActions';
import showToast from '@/lib/utils/toast';
import useRecord from '@/hooks/common/data/useRecord';
import useDeleteRecord from '@/hooks/common/data/useDeleteRecord';

const useProjectDetails = () => {
  const router = useRouter();
  const { id, record } = useLocalSearchParams();
  const { updateProject } = useProjectActions();
  const { payload, setPayload, loading, reload } = useRecord<any>('/api/projects', id, record, 'project');
  const [showEdit, setShowEdit] = useState(false);
  const [timePreset, setTimePreset] = useState<{ date: string; startTime: string; endTime: string; taskId: number } | null>(null);
  const project = payload?.project;
  const tasks: any[] = payload?.tasks ?? [];

  const handleBack = () => (router.canGoBack() ? router.back() : router.replace('/projects' as any));

  const applyStatus = async (status: 'Completed' | 'Active') => {
    try {
      const res = await updateProject(project.id, { status });
      // The reply has no totals, so keep the ones already loaded.
      setPayload((p: any) => (p ? { ...p, project: { ...p.project, ...res.data?.project, stats: p.project?.stats } } : p));
      return true;
    } catch (e: any) {
      Alert.alert('Error', e?.response?.data?.message || 'Failed to update project');
      return false;
    }
  };

  // The project follows its tasks: all done completes it; reopening or adding a task reopens it.
  const syncStatus = async (next: { status: string }[]) => {
    if (!project) return;
    const allDone = next.length > 0 && next.every((t) => t.status === 'Completed');
    if (allDone && project.status !== 'Completed') {
      if (await applyStatus('Completed')) showToast('success', 'All tasks done. Project marked as completed');
    } else if (!allDone && project.status === 'Completed') {
      if (await applyStatus('Active')) showToast('success', 'Project reopened');
    }
  };

  // Complete (or reopen) the whole project from the menu. Only the status changes.
  const handleSetStatus = (status: 'Completed' | 'Active') =>
    Alert.alert(status === 'Completed' ? 'Mark as completed' : 'Reopen project', status === 'Completed' ? 'Mark this project as completed? Its timers will be hidden.' : 'Reopen this project?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: status === 'Completed' ? 'Complete' : 'Reopen',
        onPress: async () => {
          if (await applyStatus(status)) Alert.alert('Success', status === 'Completed' ? 'Project marked as completed' : 'Project reopened');
        },
      },
    ]);

  const { remove } = useDeleteRecord('/api/projects', handleBack);
  const handleDelete = () => remove(project.id);

  return { setPayload, loading, reload, showEdit, setShowEdit, timePreset, setTimePreset, project, tasks, handleBack, syncStatus, handleSetStatus, handleDelete };
};

export default useProjectDetails;
