import type { Quote, QuoteItem } from '@/features/quotes/types/models';
const quoteNotesWithTerms = (quote?: Pick<Quote, 'notes' | 'terms'> | null) =>
  [quote?.notes, quote?.terms ? `Terms & Conditions:\n${quote.terms}` : ''].filter(Boolean).join('\n\n');

export default quoteNotesWithTerms;
