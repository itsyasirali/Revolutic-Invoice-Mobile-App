import axios from '@/lib/api';

const useQuoteActions = () => {
  const saveQuote = (id: number | string | undefined, body: any) =>
    id ? axios.put(`/api/quotes/${id}`, body) : axios.post('/api/quotes', body);
  const postQuoteAction = (id: number | string, path: string) => axios.post(`/api/quotes/${id}/${path}`);
  const convertQuote = (id: number | string) => axios.post(`/api/quotes/${id}/convert`);
  const cloneQuote = (id: number | string) => axios.post(`/api/quotes/${id}/clone`);
  const deleteQuote = (id: number | string) => axios.delete(`/api/quotes/${id}`);
  const sendQuote = (id: number | string, body: any) => axios.post(`/api/quotes/${id}/send`, body);
  return { saveQuote, postQuoteAction, convertQuote, cloneQuote, deleteQuote, sendQuote };
};

export default useQuoteActions;
