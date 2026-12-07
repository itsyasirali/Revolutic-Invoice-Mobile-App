import type { ImportKind, RowStatus, ImportIssue, ImportRow } from '@/features/import/types/hooks';

// Mirrors the web app's KIND_ENTITY mapping (lib/import/types.ts).
const KIND_ENTITY: Record<ImportKind, string> = {
  contacts: 'customers',
  items: 'items',
  projects: 'projects',
  expenses: 'expenses',
  quotes: 'quotes',
  invoices: 'invoices',
  payments: 'payments',
  timesheets: 'timesheets',
};

export default KIND_ENTITY;
