import { useMemo, useState } from 'react';
import nextSort from '@/lib/utils/sortRows/nextSort';
import sortRows from '@/lib/utils/sortRows/sortRows';
import type { SortState } from '@/types/lib';
import type { ListMenuOptions } from '@/types/hooks';

/** Sort menu of a list screen: rows always sorted on the client, newest first by default */
const useListMenu = <T,>({ rows, sortFields }: ListMenuOptions<T>) => {
  const [sort, setSort] = useState<SortState>(() => {
    const field = sortFields.find((f) => f.value === 'created') ?? sortFields.find((f) => f.value === 'date') ?? sortFields[0];
    return { value: field.value, dir: 'desc' };
  });

  const sorted = useMemo(
    () => sortRows(rows, sortFields, sort),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rows, sort]
  );

  return {
    rows: sorted,
    menu: {
      sort: {
        options: sortFields.map(({ label, value }) => ({ label, value })),
        active: sort,
        // Choosing the same field again flips the direction.
        onChange: (value: string) => setSort((s) => nextSort(s, value)),
      },
    },
  };
};

export default useListMenu;
