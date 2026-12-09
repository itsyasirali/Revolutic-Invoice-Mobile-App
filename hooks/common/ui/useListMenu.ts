import { useMemo, useState } from 'react';
import nextSort from '@/lib/utils/sortRows/nextSort';
import sortRows from '@/lib/utils/sortRows/sortRows';
import type { ListMenuOptions } from '@/types/hooks';

/** Sort menu of a list screen: rows sorted on the client by the chosen field */
const useListMenu = <T,>({ rows, sortFields }: ListMenuOptions<T>) => {
  const [sort, setSort] = useState<{ value: string; dir: 'asc' | 'desc' } | null>(null);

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
        onClear: () => setSort(null),
      },
    },
  };
};

export default useListMenu;
