import React from 'react';
import { View, Text } from 'react-native';
import MonthChart from '@/features/reports/components/MonthChart';
import Section from '@/features/reports/components/blocks/Section';
import Kpi from '@/features/reports/components/blocks/Kpi';
import { colors as palette } from '@/lib/colors';
import type { ReportsTabProps } from '@/features/reports/types/props';

const BLUE = palette.primary;
const RED = palette.danger;
const GREEN = palette.success;
const AMBER = palette.warning;

/** The overview report */
const OverviewTab: React.FC<ReportsTabProps> = ({ report, data }) => {
  const { money, s, cur, profitPositive } = report;

  return (
    <>
      <View className="rounded-md p-5 mb-4" style={{ backgroundColor: profitPositive ? palette.teal[700] : palette.red[700] }}>
        <Text className="text-white/80 text-xs font-semibold uppercase tracking-wide">Net Profit</Text>
        <Text className="text-white text-3xl font-extrabold mt-1" numberOfLines={1} adjustsFontSizeToFit>
          {money(s?.netProfit)}
        </Text>
        <Text className="text-white/70 text-xs mt-1">Received minus expenses • {data.rangeLabel}</Text>
      </View>
      <View className="flex-row gap-3 mb-3">
        <Kpi label="Invoiced" value={money(s?.invoiced)} icon="receipt-outline" color={BLUE} />
        <Kpi label="Received" value={money(s?.received)} icon="arrow-down-circle-outline" color={GREEN} />
      </View>
      <View className="flex-row gap-3 mb-4">
        <Kpi label="Expenses" value={money(s?.expenses)} icon="wallet-outline" color={RED} />
        <Kpi label="Outstanding" value={money(s?.outstanding)} icon="time-outline" color={AMBER} />
      </View>
      <Section title="Income vs Expenses" hint="Payments received against expenses, by month">
        <MonthChart
          months={data.months}
          currency={cur}
          bars={[
            { key: 'income', name: 'Income', color: palette.blue[500] },
            { key: 'expenses', name: 'Expenses', color: palette.danger },
          ]}
        />
      </Section>
    </>
  );
};

export default OverviewTab;
