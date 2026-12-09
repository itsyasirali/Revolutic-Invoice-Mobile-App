import axios from '@/lib/api';

const useProjectActions = () => {
  const createProject = (body: object) => axios.post('/v1/projects', body);
  const updateProject = (id: number | string, body: object) => axios.put(`/v1/projects/${id}`, body);
  const createTask = (projectId: number | string, body: object) => axios.post(`/v1/projects/${projectId}/tasks`, body);
  const updateTask = (projectId: number | string, taskId: number | string, body: object) =>
    axios.put(`/v1/projects/${projectId}/tasks/${taskId}`, body);
  const deleteTask = (projectId: number | string, taskId: number | string) =>
    axios.delete(`/v1/projects/${projectId}/tasks/${taskId}`);
  return { createProject, updateProject, createTask, updateTask, deleteTask };
};

export default useProjectActions;
