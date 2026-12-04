import type { SortState } from '@/types/lib';

/** Choosing the same field again flips the direction. */
const nextSort = (current: SortState, value: string): SortState =>
  current && current.value === value ? { value, dir: current.dir === 'asc' ? 'desc' : 'asc' } : { value, dir: 'asc' };

export default nextSort;
