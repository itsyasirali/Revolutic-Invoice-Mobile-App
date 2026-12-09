import axios from '@/lib/api';

const useQuoteActions = () => {
  const saveQuote = (id: number | string | undefined, body: object) =>
    id ? axios.put(`/api/quotes/${id}`, body) : axios.post('/api/quotes', body);
  const postQuoteAction = (id: number | string, path: string) => axios.post(`/api/quotes/${id}/${path}`);
  const cloneQuote = (id: number | string) => axios.post(`/api/quotes/${id}/clone`);
  const deleteQuote = (id: number | string) => axios.delete(`/api/quotes/${id}`);
  const sendQuote = (id: number | string, body: object) => axios.post(`/api/quotes/${id}/send`, body);
  return { saveQuote, postQuoteAction, cloneQuote, deleteQuote, sendQuote };
};

export default useQuoteActions;
