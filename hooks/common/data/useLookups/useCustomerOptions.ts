import { useEffect, useMemo, useState } from 'react';
import useCustomerList from '@/features/customers/hooks/list/useCustomerList/useCustomerList';
import type { DropdownOption } from '@/types/components/ui';
import { isActive } from './shared';

/** Active customers as dropdown options (full list is returned for lookups). */
const useCustomerOptions = () => {
  const { customers } = useCustomerList();
  const options: DropdownOption[] = useMemo(
    () =>
      customers
        .filter((c: any) => isActive(c.status))
        .map((c: any) => ({
          label: c.displayName || c.companyName || 'Unknown Customer',
          value: c.id,
          sublabel: [c.companyName, c.email].filter(Boolean).join(' • ') || undefined,
        })),
    [customers]
  );
  return { customers, options };
};

export default useCustomerOptions;
