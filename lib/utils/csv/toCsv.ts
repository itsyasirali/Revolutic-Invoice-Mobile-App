const escapeCell = (value: unknown) => {
  const s = value === null || value === undefined ? '' : String(value);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const toCsv = (rows: unknown[][]) => rows.map((row) => row.map(escapeCell).join(',')).join('\r\n');

export default toCsv;
