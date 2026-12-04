import { useEffect, useMemo, useState } from 'react';
import useItemList from '@/features/items/hooks/list/useItemList/useItemList';
import type { DropdownOption } from '@/types/components/ui';
import { isActive } from './shared';

/** Active items as dropdown options. */
const useItemOptions = () => {
  const { items } = useItemList();
  const options: DropdownOption[] = useMemo(
    () =>
      items
        .filter((i: any) => isActive(i.status))
        .map((i: any) => ({
          label: i.name || 'Unnamed Item',
          value: i.id,
          sublabel: i.sellingPrice ? `Price: ${i.sellingPrice} | Unit: ${i.unit || '-'}` : undefined,
        })),
    [items]
  );
  return { items, options };
};

export default useItemOptions;
