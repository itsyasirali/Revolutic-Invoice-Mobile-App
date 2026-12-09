import axios from '@/lib/api';

const useExpenseSave = () => {
  const saveExpense = (id: number | string | undefined, payload: object, config?: { headers: Record<string, string> }) =>
    id ? axios.put(`/v1/expenses/${id}`, payload, config) : axios.post('/v1/expenses', payload, config);
  return { saveExpense };
};

export default useExpenseSave;
