import quoteNotesWithTerms from './quoteNotesWithTerms';
import type { Quote, QuoteItem } from '@/features/quotes/types/models';

// Invoice-shaped view of a quote so the existing invoice HTML/PDF renderer can
// be reused (mirrors utils/quotes/quoteInvoiceAdapter.ts on the web).

const num = (v: unknown) => (Number.isFinite(Number(v)) ? Number(v) : 0);

const quoteToInvoiceDocument = (quote?: Quote | null) => {
  const lines = [...(quote?.items || [])]
    .sort((a, b) => num(a.sortOrder) - num(b.sortOrder))
    .map((i) => ({
      itemId: i.itemId ?? null,
      title: i.name,
      description: i.description || '',
      quantity: num(i.quantity),
      rate: num(i.rate),
      amount: num(i.amount),
    }));

  return {
    ...quote,
    invoiceNumber: quote?.quoteNumber,
    invoiceDate: quote?.quoteDate,
    dueDate: quote?.expiryDate,
    items: lines,
    subTotal: lines.reduce((s, l) => s + l.amount, 0),
    discountPercent: quote?.discountPercent,
    taxPercent: quote?.taxPercent,
    shipping: num(quote?.shipping),
    total: num(quote?.total),
    received: 0,
    remaining: num(quote?.total),
    previousRemaining: 0,
    notes: quoteNotesWithTerms(quote),
  };
};

export default quoteToInvoiceDocument;
