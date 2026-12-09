import useInvoiceList from '@/hooks/common/data/useInvoiceList/useInvoiceList';
import usePaymentList from '@/hooks/common/data/usePaymentList/usePaymentList';
import useDashboardCharts from '@/features/dashboard/hooks/useDashboardCharts/useDashboardCharts';

const useDashboard = () => {
  const { refreshing: invoiceRefreshing, refreshInvoices } = useInvoiceList();
  const { refreshing: paymentRefreshing, refreshPayments } = usePaymentList();

  const { refresh: refreshCharts } = useDashboardCharts();

  const isRefreshing = invoiceRefreshing || paymentRefreshing;

  const handleRefresh = async () => {
    await Promise.all([refreshInvoices(), refreshPayments(), refreshCharts()]);
  };

  return {
    isRefreshing,
    handleRefresh,
  };
};

export default useDashboard;
