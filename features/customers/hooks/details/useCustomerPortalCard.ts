import { useState } from 'react';
import useCustomerPortal from '@/features/customers/hooks/details/useCustomerPortal';

/** Portal users of a customer and the contact chooser state */
const useCustomerPortalCard = (customerId: number | string) => {
  const { users, busy, invite, remove } = useCustomerPortal(customerId);
  const [choosing, setChoosing] = useState(false);
  // Same as the web: once a contact is invited or active, no second one can be enabled
  const enabled = users.some((u) => u.status !== 'Disabled');

  return { users, busy, invite, remove, choosing, setChoosing, enabled };
};

export default useCustomerPortalCard;
