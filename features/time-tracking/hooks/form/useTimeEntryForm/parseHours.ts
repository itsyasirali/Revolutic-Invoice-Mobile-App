/** "1.5", "1:30" or "1h 30m" -> minutes (1 to 23h 59m), else null. */
const parseHours = (text: string): number | null => {
  const t = text.trim().toLowerCase().replace(',', '.'); // 1,5 is a common way to type 1.5
  if (!t) return null;
  let minutes: number | null = null;
  let m = /^(\d+):([0-5]?\d)$/.exec(t);
  if (m) minutes = Number(m[1]) * 60 + Number(m[2]);
  else if ((m = /^(?:(\d+)\s*h)?\s*(?:(\d+)\s*m)?$/.exec(t)) && (m[1] || m[2])) minutes = Number(m[1] ?? 0) * 60 + Number(m[2] ?? 0);
  else if (/^\d*\.?\d+$/.test(t)) minutes = Math.round(parseFloat(t) * 60);
  return minutes !== null && minutes >= 1 && minutes <= 1439 ? minutes : null;
};

export default parseHours;
