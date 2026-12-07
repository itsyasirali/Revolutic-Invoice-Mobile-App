import React from 'react';
import { useRouter } from 'expo-router';
import StandardModal from '@/components/ui/StandardModal';
import InvoiceForm from '@/features/invoices/components/form/InvoiceForm';

interface Props {
  conversion: { url: string; body?: object; draft: any } | null;
  onClose: () => void;
  onCreated: () => void;
}

/** Invoice form prefilled from a quote or expense. */
const ConvertInvoiceModal: React.FC<Props> = ({ conversion, onClose, onCreated }) => {
  const router = useRouter();
  return (
    <StandardModal visible={!!conversion} onClose={onClose}>
      {conversion ? (
        <InvoiceForm
          initialData={conversion.draft}
          sourceUrl={conversion.url}
          sourceBody={conversion.body}
          onCancel={onClose}
          onSaveSuccess={(invoice) => {
            onClose();
            onCreated();
            if (invoice?.id) router.push({ pathname: '/invoices/[id]' as any, params: { id: String(invoice.id) } });
          }}
        />
      ) : null}
    </StandardModal>
  );
};

export default ConvertInvoiceModal;
