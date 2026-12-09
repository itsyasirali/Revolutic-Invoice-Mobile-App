import axios from '@/lib/api';
import { renderPrint } from '@/features/templates/helpers/render';
import type { PrintOptions } from '@/features/templates/types/render';
import quoteToInvoiceDocument from './quoteToInvoiceDocument';
import quoteTemplate from './quoteTemplate';
import type { Quote, QuoteItem } from '@/features/quotes/types/models';
import type { Template } from '@/features/templates/types/template/template';

/** Loads the quote's template (falling back to the default) and renders it for printing. */
const buildQuotePrint = async (quote: Quote): Promise<PrintOptions> => {
  let template: Partial<Template> | null = quote?.template && Object.keys(quote.template).length > 3 ? quote.template : null;
  if (!template) {
    const res = await axios.get('/api/templates');
    const all: Template[] = res.data?.templates ?? res.data ?? [];
    template = all.find((t) => t.isDefault) || all[0] || null;
  }
  return renderPrint(quoteToInvoiceDocument(quote), quoteTemplate(template));
};

export default buildQuotePrint;
