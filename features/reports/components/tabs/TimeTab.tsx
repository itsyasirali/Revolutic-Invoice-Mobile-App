import React from 'react';
import { View } from 'react-native';
import Section from '@/features/reports/components/blocks/Section';
import Kpi from '@/features/reports/components/blocks/Kpi';
import Empty from '@/features/reports/components/blocks/Empty';
import ListRow from '@/features/reports/components/blocks/ListRow';
import { colors as palette } from '@/lib/colors';
import type { ReportsTabProps } from '@/features/reports/types/props';

const BLUE = palette.primary;
const GREEN = palette.success;
const AMBER = palette.warning;

/** The time report */
const TimeTab: React.FC<ReportsTabProps> = ({ report, data }) => {
  const { money, billablePct } = report;

  return (
    <>
      <View className="flex-row gap-3 mb-3">
        <Kpi label="Total Hours" value={Number(data.time.totalHours).toFixed(1)} icon="timer-outline" color={BLUE} />
        <Kpi label="Billable" value={Number(data.time.billableHours).toFixed(1)} icon="cash-outline" color={GREEN} caption={`${billablePct}% of total`} />
      </View>
      <View className="flex-row gap-3 mb-4">
        <Kpi label="Unbilled Amount" value={money(data.time.unbilledAmount)} icon="hourglass-outline" color={AMBER} />
      </View>
      <Section title="By Project" hint="Hours logged and billable value">
        {data.time.byProject.length === 0 ? (
          <Empty text="No time logged in this period." />
        ) : (
          data.time.byProject.map((p, i) => (
            <ListRow
              key={p.name}
              title={p.name}
              sub={`${Number(p.hours).toFixed(1)} h • ${Number(p.billableHours).toFixed(1)} h billable`}
              value={money(p.amount)}
              last={i === data.time.byProject.length - 1}
            />
          ))
        )}
      </Section>
    </>
  );
};

export default TimeTab;
