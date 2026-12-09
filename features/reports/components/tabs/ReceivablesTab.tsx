import React from 'react';
import { View, Text } from 'react-native';
import Section from '@/features/reports/components/blocks/Section';
import Kpi from '@/features/reports/components/blocks/Kpi';
import Empty from '@/features/reports/components/blocks/Empty';
import ListRow from '@/features/reports/components/blocks/ListRow';
import ProgressBar from '@/features/reports/components/blocks/ProgressBar';
import { colors as palette } from '@/lib/colors';
import type { ReportsTabProps } from '@/features/reports/types/props';

const BLUE = palette.primary;
const RED = palette.danger;
const AMBER = palette.warning;

/** The receivables report */
const ReceivablesTab: React.FC<ReportsTabProps> = ({ report, data }) => {
  const { money, s, maxAging } = report;

  return (
    <>
      <View className="flex-row gap-3 mb-4">
        <Kpi label="Outstanding" value={money(s?.outstanding)} icon="time-outline" color={AMBER} />
        <Kpi label="Overdue" value={money(s?.overdue)} icon="alert-circle-outline" color={RED} />
      </View>
      <Section title="Receivables Aging" hint="Unpaid balances by how late they are">
        {data.aging.map((b) => (
          <View key={b.label} className="mb-3">
            <View className="flex-row justify-between mb-1.5">
              <Text className="text-slate-600 text-sm">{b.label}</Text>
              <Text className="text-ink text-sm font-semibold">
                {money(b.amount)} <Text className="text-xs font-normal text-icon">({b.count})</Text>
              </Text>
            </View>
            <ProgressBar pct={(b.amount / maxAging) * 100} color={b.label === 'Not yet due' ? BLUE : AMBER} />
          </View>
        ))}
      </Section>
      <Section title="Most Overdue Invoices">
        {data.overdueInvoices.length === 0 ? (
          <Empty icon="checkmark-done-outline" text="Nothing is overdue." />
        ) : (
          data.overdueInvoices.map((i, idx) => (
            <ListRow
              key={i.id}
              title={`${i.invoiceNumber} • ${i.customerName}`}
              sub={`Due ${String(i.dueDate).slice(0, 10)} • ${i.daysOverdue} days overdue`}
              value={money(i.amount)}
              valueColor={palette.dangerDark}
              last={idx === data.overdueInvoices.length - 1}
            />
          ))
        )}
      </Section>
    </>
  );
};

export default ReceivablesTab;
