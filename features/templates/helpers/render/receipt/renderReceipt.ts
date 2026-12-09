import { renderPrint } from '@/features/templates/helpers/render';
import type { PrintOptions, RenderDoc, RenderTemplate } from '@/features/templates/types/render';
import receiptTemplate from './receiptTemplate';
import paymentToDocument from './paymentToDocument';
import type { RawPaymentDoc } from '@/features/payments/types/payment/payment';

const renderReceipt = (payment: RawPaymentDoc, template?: RenderTemplate | null): PrintOptions =>
  renderPrint(paymentToDocument(payment), receiptTemplate(template));

export default renderReceipt;
