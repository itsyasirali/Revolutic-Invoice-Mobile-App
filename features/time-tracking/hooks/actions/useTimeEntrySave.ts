import axios from '@/lib/api';

const useTimeEntrySave = () => {
  const saveTimeEntry = (id: number | string | undefined, body: object) =>
    id ? axios.put(`/v1/time-tracking/${id}`, body) : axios.post('/v1/time-tracking', body);
  return { saveTimeEntry };
};

export default useTimeEntrySave;
