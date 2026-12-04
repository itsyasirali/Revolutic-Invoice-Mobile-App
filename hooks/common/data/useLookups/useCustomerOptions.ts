import { useEffect, useMemo, useState } from 'react';
import toCustomerOption from '@/lib/utils/customerOption';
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
        .map(toCustomerOption),
    [customers]
  );
  return { customers, options };
};

export default useCustomerOptions;
