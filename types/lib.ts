export interface SortField<T> {
  label: string;
  value: string;
  get: (row: T) => string | number | null | undefined;
}

export type SortState = { value: string; dir: 'asc' | 'desc' } | null;

export interface ConfirmDeleteOptions {
  title?: string;
  message?: string;
  onConfirm: () => void | Promise<void>;
}
