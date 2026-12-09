import React from 'react';
import { View } from 'react-native';
import Section from '@/features/reports/components/blocks/Section';
import Kpi from '@/features/reports/components/blocks/Kpi';
import Empty from '@/features/reports/components/blocks/Empty';
import ListRow from '@/features/reports/components/blocks/ListRow';
import ProgressBar from '@/features/reports/components/blocks/ProgressBar';
import { colors as palette } from '@/lib/colors';
import type { ReportsTabProps } from '@/features/reports/types/props';

const RED = palette.danger;

/** The expenses report */
const ExpensesTab: React.FC<ReportsTabProps> = ({ report, data }) => {
  const { money, s, totalExpenses } = report;

  return (
    <>
      <View className="flex-row gap-3 mb-4">
        <Kpi label="Total Expenses" value={money(s?.expenses)} icon="wallet-outline" color={RED} />
        <Kpi label="Categories" value={String(data.expenseCategories.length)} icon="pricetags-outline" color={palette.indigo[500]} />
      </View>
      <Section title="By Category" hint="Share of total expenses">
        {data.expenseCategories.length === 0 ? (
          <Empty text="No expenses in this period." />
        ) : (
          data.expenseCategories.map((c, i) => (
            <ListRow
              key={c.name}
              title={c.name}
              sub={`${c.count} expenses • ${Math.round((c.amount / totalExpenses) * 100)}%`}
              value={money(c.amount)}
              last={i === data.expenseCategories.length - 1}
            >
              <ProgressBar pct={(c.amount / totalExpenses) * 100} color={RED} />
            </ListRow>
          ))
        )}
      </Section>
    </>
  );
};

export default ExpensesTab;
