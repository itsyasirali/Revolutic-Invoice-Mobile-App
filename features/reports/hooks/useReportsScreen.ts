import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useReports from '@/features/reports/hooks/useReports';
import useSidebar from '@/components/providers/SidebarContext/useSidebar';
import { RANGES } from '@/features/reports/helpers/constants';

/** State and derived values for the reports screen */
const useReportsScreen = () => {
  const insets = useSafeAreaInsets();
  const { openSidebar } = useSidebar();
  const [range, setRange] = useState('this-year');
  const [tab, setTab] = useState('overview');
  const [pickerOpen, setPickerOpen] = useState(false);

  const { data, loading, refreshing, load } = useReports(range);

  const cur: string = data?.currency || '';
  const money = (n?: number) =>
    `${cur} ${Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}`.trim();
  const s = data?.summary;
  const rangeLabel = RANGES.find((r) => r.value === range)?.label ?? '';
  const collectionRate = s && s.invoiced > 0 ? Math.round((s.received / s.invoiced) * 100) : 0;
  const maxAging = Math.max(1, ...(data?.aging ?? []).map((b) => b.amount));
  const totalExpenses = Math.max(1, ...[data?.expenseCategories?.reduce((a: number, c) => a + c.amount, 0) ?? 0]);
  const maxCustomer = Math.max(1, ...(data?.customers ?? []).map((c) => c.invoiced));
  const billablePct =
    data && data.time.totalHours > 0 ? Math.round((data.time.billableHours / data.time.totalHours) * 100) : 0;
  const profitPositive = (s?.netProfit ?? 0) >= 0;

  return {
    insets,
    openSidebar,
    range,
    setRange,
    tab,
    setTab,
    pickerOpen,
    setPickerOpen,
    data,
    loading,
    refreshing,
    load,
    cur,
    money,
    s,
    rangeLabel,
    collectionRate,
    maxAging,
    totalExpenses,
    maxCustomer,
    billablePct,
    profitPositive,
  };
};

export default useReportsScreen;
