import { useEffect } from 'react';
import refId from '@/features/invoices/helpers/refId';
import type { Customer } from '@/features/customers/types/customer';
import type { InvoiceFormLine } from '@/features/invoices/types/invoice/form';
import type { RawInvoiceDoc } from '@/features/invoices/types/invoice/invoice';

interface Setters {
  setInvoiceNumber: (v: string) => void;
  setInvoiceDate: (v: string) => void;
  setDueDate: (v: string) => void;
  setTemplateId: (v: string) => void;
  setDiscountPercent: (v: string) => void;
  setTaxPercent: (v: string) => void;
  setShipping: (v: string) => void;
  setNotes: (v: string) => void;
  setTerms: (v: string) => void;
  setPreviousDue: (v: number) => void;
  setCustomer: (v: Customer) => void;
  setItems: (v: InvoiceFormLine[]) => void;
}

/** Fills the form from an existing invoice once the customers have loaded */
const useInvoicePrefill = (initialData: RawInvoiceDoc | undefined, customers: Customer[], setters: Setters) => {
  const {
    setInvoiceNumber, setInvoiceDate, setDueDate, setTemplateId, setDiscountPercent, setTaxPercent,
    setShipping, setNotes, setTerms, setPreviousDue, setCustomer, setItems,
  } = setters;
  useEffect(() => {
      if (initialData && customers.length > 0) {
          setInvoiceNumber(initialData.invoiceNumber || '');
          setInvoiceDate(initialData.invoiceDate ? new Date(initialData.invoiceDate).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10));
          setDueDate(initialData.dueDate ? new Date(initialData.dueDate).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10));
          setTemplateId(String(refId(initialData.templateId) ?? ''));
          setDiscountPercent(initialData.discountPercent?.toString() || '');
          setTaxPercent(Number(initialData.taxPercent) ? String(initialData.taxPercent) : '');
          setShipping(Number(initialData.shipping) ? String(initialData.shipping) : '');
          setNotes(initialData.notes || '');
          setTerms(initialData.terms || (initialData.id ? 'Custom' : 'Due on Receipt'));

          if (String(initialData.status).toLowerCase().includes('partially paid')) {
              setPreviousDue(0);
          } else {
              setPreviousDue(Number(initialData.previousRemaining) || 0);
          }

          const customerId = refId(initialData.customerId);
          const foundCustomer = customers.find((c) => String(c.id) === String(customerId));
          if (foundCustomer) {
              setCustomer(foundCustomer);
          }

          if (initialData.items && initialData.items.length > 0) {
              setItems(initialData.items.map((item, index) => ({
                  id: index + 1,
                  itemId: refId(item.itemId) ?? '',
                  title: item.title || '',
                  description: item.description || '',
                  quantity: Number(item.quantity) || 1,
                  rate: Number(item.rate) || 0,
                  amount: Number(item.amount) || 0,
                  unit: item.unit || '',
                  sourceKey: item.sourceKey,
              })));
          }
      }
  // The setters are stable state setters
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialData, customers]);
};

export default useInvoicePrefill;
