import axios from '@/lib/api';

const useExpenseSave = () => {
  const saveExpense = (id: number | string | undefined, payload: any, config?: any) =>
    id ? axios.put(`/api/expenses/${id}`, payload, config) : axios.post('/api/expenses', payload, config);
  return { saveExpense };
};

export default useExpenseSave;
