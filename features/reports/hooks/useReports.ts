import { useCallback, useEffect, useState } from 'react';
import axios from '@/lib/api';
import type { ReportData } from '@/features/reports/types/props';

const useReports = (range: string) => {
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(
    async (isRefresh = false) => {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      try {
        const res = await axios.get('/api/reports', { params: { range } });
        setData(res.data?.data ?? null);
      } catch (e) {
        console.error('Failed to load reports', e);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [range]
  );

  useEffect(() => {
    load(false);
  }, [load]);

  return { data, loading, refreshing, load };
};

export default useReports;
