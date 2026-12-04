import type { ItemType } from '@/features/items/types/items';
import { UNITS, SERVICE_UNITS } from './constants';

/** Unit options by item type, keeping any custom value. */
const unitOptions = (current?: string | null, type?: ItemType): string[] => {
  const base: readonly string[] =
    type === 'Service' ? SERVICE_UNITS : type === 'Goods' ? UNITS : [...UNITS, ...SERVICE_UNITS];
  const value = (current ?? '').trim();
  return value && !base.includes(value) ? [...base, value].sort() : [...base];
};

export default unitOptions;
