import axios from '@/lib/api';

const useQuoteActions = () => {
  const saveQuote = (id: number | string | undefined, body: object) =>
    id ? axios.put(`/v1/quotes/${id}`, body) : axios.post('/v1/quotes', body);
  const postQuoteAction = (id: number | string, path: string) => axios.post(`/v1/quotes/${id}/${path}`);
  const cloneQuote = (id: number | string) => axios.post(`/v1/quotes/${id}/clone`);
  const deleteQuote = (id: number | string) => axios.delete(`/v1/quotes/${id}`);
  const sendQuote = (id: number | string, body: object) => axios.post(`/v1/quotes/${id}/send`, body);
  return { saveQuote, postQuoteAction, cloneQuote, deleteQuote, sendQuote };
};

export default useQuoteActions;
