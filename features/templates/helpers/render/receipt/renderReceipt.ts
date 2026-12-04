import { renderPrint } from '@/features/templates/helpers/render';
import type { PrintOptions, RenderDoc, RenderTemplate } from '@/features/templates/types/render';
import receiptTemplate from './receiptTemplate';
import paymentToDocument from './paymentToDocument';

const renderReceipt = (payment: any, template?: RenderTemplate | null): PrintOptions =>
  renderPrint(paymentToDocument(payment), receiptTemplate(template));

export default renderReceipt;
