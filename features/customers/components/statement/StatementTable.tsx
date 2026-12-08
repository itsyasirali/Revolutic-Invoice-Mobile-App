import React from 'react';
import { View, Text } from 'react-native';
import formatMoney from '@/lib/utils/money/formatMoney';
import type { StatementRow } from '@/features/customers/types/statement';

const Cell: React.FC<{ value: string; bold?: boolean; heading?: boolean }> = ({ value, bold, heading }) => (
  <Text
    className={`flex-1 text-right ${heading ? 'text-[11px] font-bold uppercase text-muted' : `text-sm text-ink ${bold ? 'font-bold' : ''}`}`}
    numberOfLines={1}
    adjustsFontSizeToFit
  >
    {value}
  </Text>
);

/** The statement by date: what was invoiced, what was paid and the balance due after it. */
const StatementTable: React.FC<{ rows: StatementRow[] }> = ({ rows }) => {
  if (rows.length === 0) return <Text className="text-center text-muted p-6">No transactions</Text>;

  return (
    <View>
      <View className="flex-row px-3 py-2.5 border-b border-slate-200 bg-slate-50">
        <Text className="flex-[1.3] text-[11px] font-bold uppercase text-muted">Date</Text>
        <Cell heading value="Invoiced" />
        <Cell heading value="Paid" />
        <Cell heading value="Balance" />
      </View>
      {rows.map((r) => (
        <View key={r.id} className="flex-row items-center px-3 py-3 border-b border-slate-100">
          <View className="flex-[1.3] pr-2">
            <Text className="text-sm font-semibold text-ink">{r.date}</Text>
            <Text className="text-xs text-muted" numberOfLines={1}>
              {r.type === 'Opening Balance' ? r.type : r.reference}
            </Text>
          </View>
          <Cell value={r.debit ? formatMoney(r.debit) : '-'} />
          <Cell value={r.credit ? formatMoney(r.credit) : '-'} />
          <Cell bold value={formatMoney(r.balance)} />
        </View>
      ))}
    </View>
  );
};

export default StatementTable;
