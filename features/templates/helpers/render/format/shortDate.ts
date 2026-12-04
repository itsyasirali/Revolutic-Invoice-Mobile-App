const shortDate = (value: unknown): string => {
  if (!value) return '';
  const d = new Date(value as any);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
};

export default shortDate;
