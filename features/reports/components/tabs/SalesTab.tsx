import React from 'react';
import { View } from 'react-native';
import MonthChart from '@/features/reports/components/MonthChart';
import Section from '@/features/reports/components/blocks/Section';
import Kpi from '@/features/reports/components/blocks/Kpi';
import Empty from '@/features/reports/components/blocks/Empty';
import ListRow from '@/features/reports/components/blocks/ListRow';
import ProgressBar from '@/features/reports/components/blocks/ProgressBar';
import { colors as palette } from '@/lib/colors';
import type { ReportsTabProps } from '@/features/reports/types/props';

const BLUE = palette.primary;
const GREEN = palette.success;
const AMBER = palette.warning;

/** The sales report */
const SalesTab: React.FC<ReportsTabProps> = ({ report, data }) => {
  const { money, s, cur, collectionRate, maxCustomer } = report;

  return (
    <>
      <View className="flex-row gap-3 mb-3">
        <Kpi label="Invoiced" value={money(s?.invoiced)} icon="receipt-outline" color={BLUE} />
        <Kpi label="Invoices" value={String(s?.invoiceCount)} icon="documents-outline" color={palette.indigo[500]} />
      </View>
      <View className="flex-row gap-3 mb-4">
        <Kpi label="Fully Paid" value={String(s?.paidCount)} icon="checkmark-circle-outline" color={GREEN} />
        <Kpi label="Collection" value={`${collectionRate}%`} icon="trending-up-outline" color={AMBER} />
      </View>
      <Section title="Invoiced by Month" hint="Excludes draft and cancelled invoices">
        <MonthChart months={data.months} currency={cur} bars={[{ key: 'invoiced', name: 'Invoiced', color: palette.blue[500] }]} />
      </Section>
      <Section title="Top Customers" hint="Ranked by amount invoiced">
        {data.customers.length === 0 ? (
          <Empty text="No invoices in this period." />
        ) : (
          data.customers.map((c, i) => (
            <ListRow
              key={c.name}
              rank={i + 1}
              title={c.name}
              sub={`${c.invoices} invoices • received ${money(c.received)}`}
              value={money(c.invoiced)}
              last={i === data.customers.length - 1}
            >
              <ProgressBar pct={(c.invoiced / maxCustomer) * 100} color={BLUE} />
            </ListRow>
          ))
        )}
      </Section>
    </>
  );
};

export default SalesTab;
