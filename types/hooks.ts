import type { useListMenu } from '@/hooks/common/useListMenu';
import type { SortField } from '@/types/lib';
import type { ImportKind } from '@/features/import/types/hooks';

export type ListMenusRow = any;

export interface ExportColumn<T> {
  header: string;
  get: (row: T) => unknown;
}

export interface ListMenuOptions<T> {
  rows: T[];
  sortFields: SortField<T>[];
  exportColumns: ExportColumn<T>[];
  /** Base name of the exported file, e.g. "customers". */
  filename: string;
  importKind?: ImportKind;
  importLabel?: string;
  onRefresh: () => unknown;
}

export interface RecordListOptions<T> {
  url: string;
  listKey: string;
  searchText: (item: T) => string;
  matchFilter?: (item: T, filter: string) => boolean;
}

export interface TimerState {
  /** ISO time the very first Start happened. */
  startedAt: string | null;
  /** Active milliseconds accumulated before the current run. */
  accumulatedMs: number;
  /** Epoch ms when the current run began, null while paused or stopped. */
  runningSince: number | null;
}

export type ListMenuProps = ReturnType<typeof useListMenu>['menu'];
