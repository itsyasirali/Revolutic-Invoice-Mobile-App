import type { ItemType } from '@/features/items/types/items';

/** Standard units offered for Goods items (same list as the web app). */
export const UNITS = ['box', 'cm', 'dz', 'ft', 'g', 'in', 'kg', 'km', 'lb', 'm', 'mg', 'ml', 'pcs'] as const;

/** Time-based units offered for Service items. */
export const SERVICE_UNITS = ['hourly', 'daily', 'weekly', 'monthly', 'yearly'] as const;

/** Unit options by item type, keeping any custom value. */
export const unitOptions = (current?: string | null, type?: ItemType): string[] => {
  const base: readonly string[] =
    type === 'Service' ? SERVICE_UNITS : type === 'Goods' ? UNITS : [...UNITS, ...SERVICE_UNITS];
  const value = (current ?? '').trim();
  return value && !base.includes(value) ? [...base, value].sort() : [...base];
};
