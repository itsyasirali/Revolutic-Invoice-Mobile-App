import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import useSidebar from "@/components/providers/SidebarContext/useSidebar";
import useNotifications from "@/features/notifications/hooks/useNotifications/useNotifications";
import useDashboardHeader from "@/features/dashboard/hooks/useDashboardHeader";
import OrganizationSwitcher from "@/features/organization/components/list/OrganizationSwitcher";
import { colors } from '@/lib/colors';
import type { DashboardHeaderProps } from '@/features/dashboard/types/props';


const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  userName: customUserName,
}) => {
  const {
    userName,
    greeting,
    insets,
    handleGoSettings,
  } = useDashboardHeader(customUserName);
  const { openSidebar } = useSidebar();
  const router = useRouter();
  const { unreadCount } = useNotifications();

  return (
    <View
      className="px-4 pb-2 bg-slate-100"
      style={{ paddingTop: insets.top + 3 }}
    >
      <View className="flex-row items-center justify-between">
        {/* Organization Switcher */}
        <View className="flex-1 pr-2 flex-row items-center">
          <Pressable
            onPress={openSidebar}
            className="w-10 h-10 items-center justify-center mr-1 -ml-2"
          >
            <Ionicons name="menu" size={22} color={colors.slate[700]} />
          </Pressable>
          <OrganizationSwitcher />
        </View>

        {/* Right Action Buttons */}
        <View className="flex-row items-center gap-2">
          {/* Notification Bell */}
          <Pressable
            onPress={() => router.push('/notifications' as any)}
            className="w-10 h-10 rounded-full bg-white items-center justify-center relative border border-slate-200 shadow-sm active:bg-slate-100"
          >
            <Ionicons name="notifications-outline" size={20} color={colors.slate[700]} />
            {unreadCount > 0 && (
              <View className="w-[18px] h-[18px] rounded-full bg-danger absolute -top-1 -right-1 items-center justify-center border-2 border-white">
                <Text className="text-white text-[9px] font-bold">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </Text>
              </View>
            )}
          </Pressable>

          {/* Settings Gear */}
          <Pressable
            onPress={handleGoSettings}
            className="w-10 h-10 rounded-full bg-white items-center justify-center border border-slate-200 shadow-sm active:bg-slate-100"
          >
            <Ionicons name="settings-outline" size={20} color={colors.slate[700]} />
          </Pressable>
        </View>
      </View>

      {/* Greeting */}
      <View className="mt-3">
        <Text className="text-ink text-2xl font-bold tracking-tight">
          {greeting} {userName}
        </Text>
        <Text className="text-icon text-xs font-normal mt-0.5">
          Happy Invoicing
        </Text>
      </View>
    </View>
  );
};

export default DashboardHeader;
