import { useState } from 'react';
import { Alert } from 'react-native';
import useProjectActions from '@/features/projects/hooks/actions/useProjectActions';
import type { Task, ProjectTasksProps } from '@/features/projects/types/props';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';

const useProjectTasks = ({ projectId, tasks, onTasks, onTasksChanged }: Pick<ProjectTasksProps, 'projectId' | 'tasks' | 'onTasks' | 'onTasksChanged'>) => {
  const { createTask, updateTask, deleteTask } = useProjectActions();
  const [editing, setEditing] = useState<Task | null>(null);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);

  const fail = (e: unknown, fallback: string) => Alert.alert('Error', getErrorMessage(e, fallback));
  const doneCount = tasks.filter((t) => t.status === 'Completed').length;
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  const openAdd = () => {
    setEditing(null);
    setName('');
    setDescription('');
    setOpen(true);
  };

  const openEdit = (t: Task) => {
    setEditing(t);
    setName(t.name);
    setDescription(t.description || '');
    setOpen(true);
  };

  const save = async () => {
    if (!name.trim()) return Alert.alert('Task name', 'Enter a task name.');
    setSaving(true);
    try {
      if (editing) {
        const res = await updateTask(projectId, editing.id, { name, description });
        const saved: Task = res.data?.task ?? { ...editing, name, description };
        onTasks((list) => list.map((t) => (t.id === saved.id ? saved : t)));
      } else {
        const res = await createTask(projectId, { name, description });
        if (res.data?.task) {
          onTasks((list) => [...list, res.data.task]);
          onTasksChanged?.([...tasks, res.data.task]); // a new open task reopens a completed project
        }
      }
      setOpen(false);
    } catch (e) {
      fail(e, 'Failed to save task');
    } finally {
      setSaving(false);
    }
  };

  const toggle = async (t: Task) => {
    const next: Task['status'] = t.status === 'Completed' ? 'Open' : 'Completed';
    // Show the change immediately, then confirm with the server (undo on failure).
    onTasks((list) => list.map((x) => (x.id === t.id ? { ...x, status: next } : x)));
    try {
      await updateTask(projectId, t.id, { status: next });
      onTasksChanged?.(tasks.map((x) => (x.id === t.id ? { ...x, status: next } : x)));
    } catch (e) {
      onTasks((list) => list.map((x) => (x.id === t.id ? { ...x, status: t.status } : x)));
      fail(e, 'Failed to update task');
    }
  };

  const remove = (t: Task) =>
    Alert.alert('Delete task', `Delete "${t.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteTask(projectId, t.id);
            onTasks((list) => list.filter((x) => x.id !== t.id));
            onTasksChanged?.(tasks.filter((x) => x.id !== t.id));
          } catch (e) {
            fail(e, 'Failed to delete task');
          }
        },
      },
    ]);

  return { editing, open, setOpen, name, setName, description, setDescription, saving, doneCount, pct, openAdd, openEdit, save, toggle, remove };
};

export default useProjectTasks;
