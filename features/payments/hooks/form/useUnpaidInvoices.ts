import { useState, useEffect } from 'react';
import axios from '@/lib/api';
import type { UnpaidInvoice } from '@/features/payments/types/payment/payment';

/** Open invoices of the chosen customer that can still receive a payment */
const useUnpaidInvoices = (customerId: string) => {
  const [unpaidInvoices, setUnpaidInvoices] = useState<UnpaidInvoice[]>([]);

  useEffect(() => {
    if (!customerId) {
      setUnpaidInvoices([]);
      return;
    }

    const fetchUnpaidInvoices = async () => {
      try {
        // Use relative path with configured axios
        const response = await axios.get(`/api/invoices?customerId=${customerId}`);
        const invoices = response.data.invoices || response.data || [];
        const eligible = invoices.filter((inv: UnpaidInvoice) => {
          const status = inv.status?.toLowerCase() || '';
          return (status === 'sent' || status === 'partially paid' || status === 'overdue') && (inv.remaining || 0) > 0;
        });
        setUnpaidInvoices(eligible);
      } catch (error) {
        console.error('Error fetching unpaid invoices:', error);
        setUnpaidInvoices([]);
      }
    };

    fetchUnpaidInvoices();
  }, [customerId]);

  return { unpaidInvoices, setUnpaidInvoices };
};

export default useUnpaidInvoices;
