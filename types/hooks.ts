import type useListMenu from '@/hooks/common/ui/useListMenu';
import type { SortField } from '@/types/lib';

export interface ListMenuOptions<T> {
  rows: T[];
  sortFields: SortField<T>[];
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
