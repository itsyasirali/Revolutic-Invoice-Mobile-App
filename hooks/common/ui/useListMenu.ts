import { useMemo, useState } from 'react';
import { Alert } from 'react-native';
import exportCsv from '@/lib/utils/csv/exportCsv';
import nextSort from '@/lib/utils/sortRows/nextSort';
import sortRows from '@/lib/utils/sortRows/sortRows';
import type { SortField } from '@/types/lib';
import type { ListMenuOptions } from '@/types/hooks';

/**
 * Shared "..." menu behaviour for list screens (same as the web): sorted rows
 * (client side), CSV export of what is shown, import and refresh.
 */
const useListMenu = <T>({ rows, sortFields, exportColumns, filename, importKind, importLabel, onRefresh }: ListMenuOptions<T>) => {
  const [sort, setSort] = useState<{ value: string; dir: 'asc' | 'desc' } | null>(null);

  const sorted = useMemo(
    () => sortRows(rows, sortFields, sort),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rows, sort]
  );

  const handleExport = async () => {
    if (sorted.length === 0) return Alert.alert('Nothing to export', 'There are no records in this list.');
    const header = exportColumns.map((c) => c.header);
    const body = sorted.map((r) => exportColumns.map((c) => c.get(r) ?? ''));
    await exportCsv(`${filename}-${new Date().toISOString().slice(0, 10)}.csv`, [header, ...body]);
  };

  return {
    rows: sorted,
    menu: {
      sort: {
        options: sortFields.map(({ label, value }) => ({ label, value })),
        active: sort,
        // Choosing the same field again flips the direction.
        onChange: (value: string) => setSort((s) => nextSort(s, value)),
        onClear: () => setSort(null),
      },
      importKind,
      importLabel,
      onExport: handleExport,
      onRefresh,
    },
  };
};

export default useListMenu;
