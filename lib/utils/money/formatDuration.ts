/** Minutes -> "2h 05m". */
const formatDuration = (minutes?: number | null) => {
  const m = Math.max(0, Math.round(Number(minutes) || 0));
  return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
};

export default formatDuration;
