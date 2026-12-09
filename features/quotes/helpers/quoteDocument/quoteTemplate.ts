import type { Template } from '@/features/templates/types/template/template';
/** Template config with quote wording, as the web does before rendering. */
const quoteTemplate = (template?: Partial<Template> | null) => ({
  ...(template || {}),
  invoiceLabel: 'QUOTE',
  invoiceDateLabel: 'Quote Date',
  dueDateLabel: 'Expiry Date',
  balanceDueLabel: 'Total',
  showTotal: false,
  showPreviousDue: false,
});

export default quoteTemplate;
