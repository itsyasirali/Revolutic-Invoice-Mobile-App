import axios from '@/lib/api';

/** Deletes records one by one where the API has no batch delete; reports the first failure. */
const deleteEach = async (url: string, ids: number[]) => {
  const results = await Promise.allSettled(ids.map((id) => axios.delete(`${url}/${id}`)));
  const failed = results.filter((r) => r.status === 'rejected') as PromiseRejectedResult[];
  if (failed.length) {
    const reason = failed[0].reason?.response?.data?.message || 'Delete failed';
    throw { response: { data: { message: `${failed.length} of ${ids.length} not deleted: ${reason}` } } };
  }
};

export default deleteEach;
