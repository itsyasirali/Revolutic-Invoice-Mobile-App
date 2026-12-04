import useInvoiceList from '@/features/invoices/hooks/list/useInvoiceList/useInvoiceList';
import usePaymentList from '@/features/payments/hooks/list/usePaymentList/usePaymentList';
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
