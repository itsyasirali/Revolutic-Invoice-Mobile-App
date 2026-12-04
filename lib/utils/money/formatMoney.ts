const formatMoney = (value: unknown, currency?: string | null) => {
  const n = Number(value ?? 0);
  const safe = Number.isFinite(n) ? n : 0;
  const text = safe.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return currency ? `${currency} ${text}` : text;
};

export default formatMoney;
