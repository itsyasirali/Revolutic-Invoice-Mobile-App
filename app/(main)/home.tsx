import React from "react";
import { View, ScrollView, RefreshControl } from "react-native";
import useDashboard from "@/features/dashboard/hooks/useDashboard";
import DashboardHeader from "@/features/dashboard/components/DashboardHeader";
import RevenueHeroCard from "@/features/dashboard/components/RevenueHeroCard";
import IncomeExpenseCard from "@/features/dashboard/components/IncomeExpenseCard";
import QuickActions from "@/features/dashboard/components/QuickActions";
import RecentInvoicesList from "@/features/dashboard/components/RecentInvoicesList";
import { colors as palette } from '@/lib/colors';

const Home: React.FC = () => {
  const { isRefreshing, handleRefresh } = useDashboard();

  return (
    <View className="flex-1 bg-background">
      {/* Fixed Dashboard Header */}
      <DashboardHeader />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 16 }}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={palette.primary}
            colors={[palette.primary]}
          />
        }
      >
        {/* Dynamic Revenue Hero Card */}
        <RevenueHeroCard />

        {/* 2. Main Content Body */}
        <View className="px-4 mt-4 gap-4">
          <QuickActions />
          <IncomeExpenseCard />
          <RecentInvoicesList />
        </View>
      </ScrollView>
    </View>
  );
};

export default Home;
