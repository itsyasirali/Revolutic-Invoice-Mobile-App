import type { Project } from '@/features/projects/types/models';
export interface ProjectFormProps {
  project?: Project | null;
  onCancel: () => void;
  onSuccess: () => void;
}

export interface Task {
  id: number;
  name: string;
  description?: string | null;
  status: 'Open' | 'Completed';
}

export interface ProjectTasksProps {
  projectId: number;
  tasks: Task[];
  /** Applies a change to the task list locally; no refetch of the project. */
  onTasks: (update: (tasks: Task[]) => Task[]) => void;
  /** Called with the new task list after every successful change, so the project status can follow it. */
  onTasksChanged?: (tasks: Task[]) => void;
  /** Hourly projects can time their tasks; the timer lives on each open task. */
  timerEnabled?: boolean;
  onTimerStop?: (task: Task, preset: TimerPreset) => void;
}

export interface TimerPreset {
  date: string;
  startTime: string;
  endTime: string;
}
