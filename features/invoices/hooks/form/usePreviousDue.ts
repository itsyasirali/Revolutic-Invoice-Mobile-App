import { useEffect } from 'react';
import axios from '@/lib/api';
import refId from '@/features/invoices/helpers/refId';
import type { Customer } from '@/features/customers/types/customer';
import type { RawInvoiceDoc } from '@/features/invoices/types/invoice/invoice';

interface Options {
  customer: Customer | null;
  isEditing: boolean;
  initialData: RawInvoiceDoc | undefined;
  setPreviousDue: (v: number) => void;
  setTemplateId: (v: string) => void;
}

/** For a new invoice: the customer's unpaid balance and last used template */
const usePreviousDue = ({ customer, isEditing, initialData, setPreviousDue, setTemplateId }: Options) => {
  useEffect(() => {
      if (!isEditing) {
          if (customer) {
              const fetchCustomerData = async () => {
                  try {
                      const response = await axios.get(`/api/invoices?customerId=${customer.id}`);
                      const allInvoices = Array.isArray(response.data) ? response.data : response.data.invoices || [];

                      const payableInvoices = allInvoices.filter((inv: RawInvoiceDoc) => {
                          const status = (inv.status || '').toLowerCase();
                          return ['sent', 'partially paid', 'overdue'].includes(status);
                      });

                      const totalDue = payableInvoices.reduce((sum: number, inv: RawInvoiceDoc) => sum + (Number(inv.remaining) || 0), 0);
                      setPreviousDue(totalDue);

                      // A converted invoice keeps the template it came with.
                      if (initialData?.templateId) return;
                      if (allInvoices.length > 0) {
                          allInvoices.sort((a: RawInvoiceDoc, b: RawInvoiceDoc) => new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime());
                          const lastInvoice = allInvoices[0];
                          if (lastInvoice.templateId) {
                              setTemplateId(String(refId(lastInvoice.templateId)));
                          } else {
                              setTemplateId('');
                          }
                      } else {
                          setTemplateId('');
                      }
                  } catch {
                      // ignored
                  }
              };
              fetchCustomerData();
          } else {
              setPreviousDue(0);
          }
      }
  // The setters are stable state setters
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [customer, isEditing, initialData]);
};

export default usePreviousDue;
