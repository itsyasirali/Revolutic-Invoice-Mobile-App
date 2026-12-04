import CURRENCY_SYMBOLS from './CURRENCY_SYMBOLS';

const getCurrencySymbol = (code?: string): string => {
  if (!code) return "₨";
  const upper = code.trim().toUpperCase();
  return CURRENCY_SYMBOLS[upper] || upper;
};

export default getCurrencySymbol;
