import { useState } from 'react';
import type { RawInvoiceDoc } from '@/features/invoices/types/invoice/invoice';

/** A new invoice pre-filled from this one; nothing is saved until Create is pressed */
const useInvoiceClone = (invoiceData: RawInvoiceDoc, onCloseMenu: () => void) => {
  const [clone, setClone] = useState<RawInvoiceDoc | null>(null);
  const openClone = () => {
    onCloseMenu();
    const today = new Date().toISOString().slice(0, 10);
    const { id, status, previousRemaining, received, remaining, createdAt, updatedAt, writeOffs, ...copy } =
      invoiceData;
    setClone({ ...copy, invoiceNumber: '', invoiceDate: today, dueDate: today, terms: 'Due on Receipt' });
  };

  return { clone, setClone, openClone };
};

export default useInvoiceClone;
