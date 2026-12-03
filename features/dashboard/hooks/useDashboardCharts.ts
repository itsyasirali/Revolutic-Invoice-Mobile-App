import useSWR, { mutate as globalMutate } from 'swr';
import axios from '@/lib/api';
import type { DashboardCharts } from '@/features/dashboard/types/hooks';


export const DASHBOARD_KEY = '/api/dashboard';

const fetchDashboard = async (): Promise<DashboardCharts> => {
  const res = await axios.get(DASHBOARD_KEY);
  return res.data?.data;
};

/** Chart data from the same service the web dashboard uses (one shared request). */
export const useDashboardCharts = () => {
  const { data, isLoading } = useSWR<DashboardCharts>(DASHBOARD_KEY, fetchDashboard, {
    revalidateOnFocus: false,
    dedupingInterval: 30000,
    onError: (e) => console.error('Failed to load dashboard charts', e),
  });
  return { data, loading: isLoading && !data, refresh: () => globalMutate(DASHBOARD_KEY) };
};
