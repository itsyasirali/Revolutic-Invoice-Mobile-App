import { useEffect, useState } from 'react';
import axios from '@/lib/api';
import formatDate from '@/lib/utils/money/formatDate';
import formatMoney from '@/lib/utils/money/formatMoney';
import formatDuration from '@/lib/utils/money/formatDuration';
import type { CustomerRecordRaw, CustomerRecordRow, CustomerRecordType } from '@/features/customers/types/props';

const SOURCES: Record<CustomerRecordType, { url: string; key: string; path: CustomerRecordRow['path']; row: (r: CustomerRecordRaw) => Omit<CustomerRecordRow, 'id' | 'path'> }> = {
  Quotes: {
    url: '/api/quotes',
    key: 'quotes',
    path: '/quotes/[id]',
    row: (q) => ({ title: q.quoteNumber ?? '', subtitle: formatDate(q.quoteDate), amount: formatMoney(q.total, q.currency), status: q.status ?? '' }),
  },
  Expenses: {
    url: '/api/expenses',
    key: 'expenses',
    path: '/expenses/[id]',
    row: (e) => ({
      title: e.expenseNumber ?? '',
      subtitle: [formatDate(e.expenseDate), e.category?.name].filter(Boolean).join(' • '),
      amount: formatMoney(e.total, e.currency),
      status: e.status ?? '',
    }),
  },
  Time: {
    url: '/api/time-tracking',
    key: 'timeEntries',
    path: '/time-tracking/[id]',
    row: (t) => ({
      title: t.project || t.entryNumber || '',
      subtitle: [formatDate(t.date), formatDuration(Number(t.duration))].filter(Boolean).join(' • '),
      amount: formatMoney(t.amount, t.customer?.currency),
      status: t.status ?? '',
    }),
  },
};

/** One customer's quotes, expenses or time entries, newest first as the API lists them. */
const useCustomerRecords = (customerId: number | string, type: CustomerRecordType) => {
  const [rows, setRows] = useState<CustomerRecordRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const source = SOURCES[type];
    setLoading(true);
    setRows([]);
    axios
      .get(source.url)
      .then((res) => {
        const mine = (res.data?.[source.key] ?? []).filter((r: CustomerRecordRaw) => Number(r.customerId) === Number(customerId));
        if (active) setRows(mine.map((r: CustomerRecordRaw) => ({ ...source.row(r), id: r.id, path: source.path })));
      })
      .catch((err) => console.error(`Failed to load customer ${type}:`, err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [customerId, type]);

  return { rows, loading };
};

export default useCustomerRecords;
