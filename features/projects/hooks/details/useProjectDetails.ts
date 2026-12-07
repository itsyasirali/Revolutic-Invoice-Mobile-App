import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import useRecord from '@/hooks/common/data/useRecord';
import useDeleteRecord from '@/hooks/common/data/useDeleteRecord';

const useProjectDetails = () => {
  const router = useRouter();
  const { id, record } = useLocalSearchParams();
  const { payload, setPayload, loading, reload } = useRecord<any>('/api/projects', id, record, 'project');
  const [showEdit, setShowEdit] = useState(false);
  const [timePreset, setTimePreset] = useState<{ date: string; startTime: string; endTime: string; taskId: number } | null>(null);
  const project = payload?.project;
  const tasks: any[] = payload?.tasks ?? [];

  const handleBack = () => (router.canGoBack() ? router.back() : router.replace('/projects' as any));

  const { remove } = useDeleteRecord('/api/projects', handleBack);
  const handleDelete = () => remove(project.id);

  return { setPayload, loading, reload, showEdit, setShowEdit, timePreset, setTimePreset, project, tasks, handleBack, handleDelete };
};

export default useProjectDetails;
