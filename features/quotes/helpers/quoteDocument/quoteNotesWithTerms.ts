const quoteNotesWithTerms = (quote: any) =>
  [quote?.notes, quote?.terms ? `Terms & Conditions:\n${quote.terms}` : ''].filter(Boolean).join('\n\n');

export default quoteNotesWithTerms;
