import type { RawPaymentDoc } from '@/features/payments/types/payment/payment';
export interface PaymentFormProps {
  payment?: RawPaymentDoc;
  onSave: (data: RawPaymentDoc) => Promise<unknown>;
  onCancel: () => void;
  loading?: boolean;
}
