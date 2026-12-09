import { useState } from 'react';
import { TRANSACTION_TYPES } from '@/features/customers/helpers/transactionTypes';

/** Which kind of customer record is shown */
const useTransactionType = () => {
  const [type, setType] = useState<(typeof TRANSACTION_TYPES)[number]>('Invoices');

  return { type, setType };
};

export default useTransactionType;
