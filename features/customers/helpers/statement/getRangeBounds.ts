import type { StatementRange } from '@/features/customers/types/statement';

const MONTHS: Record<string, number> = { '1m': 1, '3m': 3, '6m': 6, '1y': 12 };

/** Start/end (ms) of a statement period; null means open ended. Same rules as the web. */
const getRangeBounds = (range: StatementRange, from: string, to: string): { start: number | null; end: number | null } => {
  if (range === 'all') return { start: null, end: null };
  if (range === 'custom') {
    const s = from ? new Date(`${from}T00:00:00`).getTime() : null;
    const e = to ? new Date(`${to}T23:59:59.999`).getTime() : null;
    return { start: s, end: e };
  }
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const day = now.getDate();
  const dow = (now.getDay() + 6) % 7; // Monday = 0
  const q = Math.floor(m / 3) * 3;
  const endOf = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999).getTime();
  const span = (s: Date, e: Date) => ({ start: s.getTime(), end: endOf(e) });

  switch (range) {
    case 'today':
      return span(new Date(y, m, day), now);
    case 'yesterday':
      return span(new Date(y, m, day - 1), new Date(y, m, day - 1));
    case 'thisWeek':
      return span(new Date(y, m, day - dow), now);
    case 'prevWeek':
      return span(new Date(y, m, day - dow - 7), new Date(y, m, day - dow - 1));
    case 'thisMonth':
      return span(new Date(y, m, 1), now);
    case 'prevMonth':
      return span(new Date(y, m - 1, 1), new Date(y, m, 0));
    case 'thisQuarter':
      return span(new Date(y, q, 1), now);
    case 'prevQuarter':
      return span(new Date(y, q - 3, 1), new Date(y, q, 0));
    case 'thisYear':
      return span(new Date(y, 0, 1), now);
    case 'prevYear':
      return span(new Date(y - 1, 0, 1), new Date(y - 1, 11, 31));
    default: {
      const start = new Date(y, m - MONTHS[range], day);
      return { start: start.getTime(), end: now.getTime() };
    }
  }
};

export default getRangeBounds;
