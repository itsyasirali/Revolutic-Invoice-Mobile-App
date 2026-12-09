import axios from '@/lib/api';

const useTimeEntrySave = () => {
  const saveTimeEntry = (id: number | string | undefined, body: object) =>
    id ? axios.put(`/time-tracking/${id}`, body) : axios.post('/time-tracking', body);
  return { saveTimeEntry };
};

export default useTimeEntrySave;
