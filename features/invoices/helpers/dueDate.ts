// Same payment terms and date math as the web (UTC, to avoid off-by-one days).
export const PAYMENT_TERMS = [
  'Due end of next month',
  'Due end of the month',
  'Due on Receipt',
  'Net 15',
  'Net 30',
  'Net 45',
  'Net 60',
  'Custom',
];

export const calculateDueDate = (terms: string, invoiceDate: string): string => {
  const date = new Date(invoiceDate);
  if (Number.isNaN(date.getTime())) return invoiceDate;
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth();
  const net = /^Net (\d+)$/.exec(terms);
  if (net) date.setUTCDate(date.getUTCDate() + Number(net[1]));
  else if (terms === 'Due end of the month') return new Date(Date.UTC(year, month + 1, 0)).toISOString().slice(0, 10);
  else if (terms === 'Due end of next month') return new Date(Date.UTC(year, month + 2, 0)).toISOString().slice(0, 10);
  return date.toISOString().slice(0, 10);
};
