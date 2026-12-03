import React from "react";
import { View, Text, Pressable, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import useRecentInvoices from '@/features/dashboard/hooks/useRecentInvoices';
import type { InvoiceDisplayItem } from '@/features/dashboard/types/hooks';
import { colors } from '@/lib/colors';
import type { RecentInvoicesListProps } from '@/features/dashboard/types/props';

export type { InvoiceDisplayItem };


const RecentInvoicesList: React.FC<RecentInvoicesListProps> = (props) => {
  const { invoices, loading, handleInvoicePress } = useRecentInvoices(props);

  return (
    <View className="bg-white rounded-md p-4 border border-slate-100 shadow-sm">
      {/* Header */}
      <View className="flex-row items-center justify-between mb-3.5">
        <Text className="text-slate-900 font-bold text-[16px]">
          Recent Invoices
        </Text>
      </View>

      {/* Content */}
      {loading ? (
        <View className="py-8 items-center justify-center">
          <ActivityIndicator size="small" color={colors.primary} />
        </View>
      ) : invoices.length > 0 ? (
        <View>
          {invoices.map((inv) => (
            <Pressable
              key={inv.id}
              onPress={() => handleInvoicePress(inv)}
              className="flex-row items-center justify-between py-3 border-b border-slate-100 active:opacity-75"
            >

              {/* Left: Invoice info */}
              <View className="flex-row items-center flex-1 mr-2">
                <View className="flex-1">
                  <Text
                    className="text-slate-900 font-bold text-[13px]"
                    numberOfLines={1}
                  >
                    {inv.invoiceNumber}
                  </Text>
                  <Text
                    className="text-icon text-[11px] mt-0.5"
                    numberOfLines={1}
                  >
                    {inv.customer} • {inv.date}
                  </Text>
                </View>
              </View>

              {/* Right: Amount + Status Badge */}
              <View className="items-end">
                <Text className="text-slate-900 font-extrabold text-[13.5px]">
                  {inv.amount}
                </Text>
                <View
                  className={`mt-1`}
                >
                  <Text className={`text-[10.5px] font-bold ${inv.badgeText}`}>
                    {inv.status}
                  </Text>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      ) : (
        <View className="py-8 items-center justify-center">
          <Ionicons name="document-text-outline" size={32} color={colors.line} />
          <Text className="text-icon text-[12px] mt-2 font-medium text-center">
            No recent invoices found
          </Text>
        </View>
      )}
    </View>
  );
};

export default RecentInvoicesList;
