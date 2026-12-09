import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import useRecord from '@/hooks/common/data/useRecord';
import useDeleteRecord from '@/hooks/common/data/useDeleteRecord';
import type { Project } from '@/features/projects/types/models';
import type { Task } from '@/features/projects/types/props';

const useProjectDetails = () => {
  const router = useRouter();
  const { id, record } = useLocalSearchParams();
  const { payload, setPayload, loading, reload } = useRecord<{ project?: Project; tasks?: Task[] }>('/api/projects', id, record, 'project');
  const [showEdit, setShowEdit] = useState(false);
  const [timePreset, setTimePreset] = useState<{ date: string; startTime: string; endTime: string; taskId: number } | null>(null);
  const project = payload?.project;
  const tasks = payload?.tasks ?? [];

  const handleBack = () => (router.canGoBack() ? router.back() : router.replace('/projects'));

  const { remove } = useDeleteRecord('/api/projects', handleBack);
  const handleDelete = () => project && remove(project.id);

  return { setPayload, loading, reload, showEdit, setShowEdit, timePreset, setTimePreset, project, tasks, handleBack, handleDelete };
};

export default useProjectDetails;
