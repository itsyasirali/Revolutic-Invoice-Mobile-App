import axios from '@/lib/api';

const useExpenseSave = () => {
  const saveExpense = (id: number | string | undefined, payload: object, config?: { headers: Record<string, string> }) =>
    id ? axios.put(`/api/expenses/${id}`, payload, config) : axios.post('/api/expenses', payload, config);
  return { saveExpense };
};

export default useExpenseSave;
