import React from 'react';
import { View, Text, Pressable, ScrollView, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ListPageHeader from '@/components/ui/ListPageHeader';
import Tabs from '@/components/ui/Tabs';
import { TABS } from '@/features/reports/helpers/constants';
import PeriodSheet from '@/features/reports/components/PeriodSheet';
import OverviewTab from '@/features/reports/components/tabs/OverviewTab';
import SalesTab from '@/features/reports/components/tabs/SalesTab';
import ReceivablesTab from '@/features/reports/components/tabs/ReceivablesTab';
import ExpensesTab from '@/features/reports/components/tabs/ExpensesTab';
import TimeTab from '@/features/reports/components/tabs/TimeTab';
import Empty from '@/features/reports/components/blocks/Empty';
import useReportsScreen from '@/features/reports/hooks/useReportsScreen';
import { colors as palette } from '@/lib/colors';

const BLUE = palette.primary;

const ReportsScreen: React.FC = () => {
  const report = useReportsScreen();
  const { range, setRange, tab, setTab, pickerOpen, setPickerOpen, data, loading, refreshing, load, rangeLabel } = report;

  return (
    <View className="flex-1 bg-background">
      <ListPageHeader
        title="Reports"
        actions={
          <Pressable
            onPress={() => setPickerOpen(true)}
            className="flex-row items-center bg-white border border-slate-200 rounded-md px-3 h-10 active:bg-slate-50"
          >
            <Ionicons name="calendar-outline" size={16} color={BLUE} />
            <Text className="text-sm font-semibold text-slate-700 mx-2">{rangeLabel}</Text>
            <Ionicons name="chevron-down" size={14} color={palette.icon} />
          </Pressable>
        }
      />

      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      {loading && !data ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={BLUE} />
        </View>
      ) : !data ? (
        <Empty icon="cloud-offline-outline" text="Could not load reports. Pull down to retry." />
      ) : (
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ padding: 16, paddingBottom: 28 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => load(true)} tintColor={BLUE} colors={[BLUE]} />}
        >
          {tab === 'overview' && <OverviewTab report={report} data={data} />}
          {tab === 'sales' && <SalesTab report={report} data={data} />}
          {tab === 'receivables' && <ReceivablesTab report={report} data={data} />}
          {tab === 'expenses' && <ExpensesTab report={report} data={data} />}
          {tab === 'time' && <TimeTab report={report} data={data} />}
        </ScrollView>
      )}

      <PeriodSheet visible={pickerOpen} range={range} onSelect={setRange} onClose={() => setPickerOpen(false)} />
    </View>
  );
};

export default ReportsScreen;
