import axios from '@/lib/api';

const useQuoteActions = () => {
  const saveQuote = (id: number | string | undefined, body: object) =>
    id ? axios.put(`/quotes/${id}`, body) : axios.post('/quotes', body);
  const postQuoteAction = (id: number | string, path: string) => axios.post(`/quotes/${id}/${path}`);
  const cloneQuote = (id: number | string) => axios.post(`/quotes/${id}/clone`);
  const deleteQuote = (id: number | string) => axios.delete(`/quotes/${id}`);
  const sendQuote = (id: number | string, body: object) => axios.post(`/quotes/${id}/send`, body);
  return { saveQuote, postQuoteAction, cloneQuote, deleteQuote, sendQuote };
};

export default useQuoteActions;
