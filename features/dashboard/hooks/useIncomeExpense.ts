import { useMemo, useState } from 'react';
import useDashboardCharts from '@/features/dashboard/hooks/useDashboardCharts/useDashboardCharts';

/** Revenue chart data for the selected period; 1 month shows weekly points */
const useIncomeExpense = () => {
  const { data, loading } = useDashboardCharts();
  const [period, setPeriod] = useState<number>(6);
  const isWeekly = period === 1;

  const visible = useMemo(() => {
    if (!data) return [];
    if (isWeekly) return data.revenueOverviewWeekly ?? [];
    const all = data.revenueOverview ?? [];
    return all.slice(Math.max(all.length - period, 0));
  }, [data, period, isWeekly]);

  return { data, loading, period, setPeriod, isWeekly, visible };
};

export default useIncomeExpense;
