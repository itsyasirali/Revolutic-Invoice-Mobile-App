/** Standard units offered for Goods items (same list as the web app). */
export const UNITS = ['box', 'cm', 'dz', 'ft', 'g', 'in', 'kg', 'km', 'lb', 'm', 'mg', 'ml', 'pcs'] as const;

/** Units offered for Service items: time-based, or a fixed price. */
export const SERVICE_UNITS = ['hourly', 'daily', 'weekly', 'monthly', 'yearly', 'fixed'] as const;
