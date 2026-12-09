import { useState } from 'react';
import axios from '@/lib/api';
import showToast from '@/lib/utils/toast';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';
import type { RawInvoiceDoc } from '@/features/invoices/types/invoice/invoice';

interface Conversion {
  url: string;
  body?: object;
  draft: RawInvoiceDoc;
}

/** Loads the prefill for converting a record; the invoice is created when the form is saved. */
const useConvertToInvoice = () => {
  const [conversion, setConversion] = useState<Conversion | null>(null);

  const startConversion = async (url: string, body: object = {}) => {
    try {
      const res = await axios.post(url, { ...body, preview: true });
      setConversion({ url, body, draft: res.data.draft });
    } catch (e) {
      showToast('error', getErrorMessage(e, 'Could not load the invoice details'));
    }
  };

  return { conversion, startConversion, closeConversion: () => setConversion(null) };
};

export default useConvertToInvoice;
