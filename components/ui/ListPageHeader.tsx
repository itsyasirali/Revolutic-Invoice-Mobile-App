import React from "react";
import { View, Text, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import useSidebar from "@/components/providers/SidebarContext/useSidebar";
import ListMenu from "@/components/ui/ListMenu";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from '@/lib/colors';
import type { ListPageHeaderProps } from '@/types/components/records';


const ListPageHeader: React.FC<ListPageHeaderProps> = ({
  title,
  onAddPress,
  addLabel,
  actions,
  menu,
  showBackButton = true,
  onBackPress,
}) => {
  const insets = useSafeAreaInsets();

  const { openSidebar } = useSidebar();

  // Root lists open the sidebar; pass onBackPress to get a back arrow instead.
  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      openSidebar();
    }
  };

  return (
    <View
      className="flex-row items-center justify-between px-4 pb-1 bg-background"
      style={{ paddingTop: insets.top + 3 }}
    >
      <View className="flex-row items-center flex-1 mr-2">
        {showBackButton && (
          <Pressable
            onPress={handleBack}
            className="mr-2.5 p-1.5 -ml-1.5 rounded-full active:bg-slate-200"
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <MaterialIcons name={onBackPress ? "arrow-back" : "menu"} size={24} color={colors.ink} />
          </Pressable>
        )}
        <Text
          className="text-2xl font-bold text-ink flex-1"
          numberOfLines={1}
        >
          {title}
        </Text>
      </View>
      <View className="flex-row items-center">
      {actions}
      {onAddPress && (
        <Pressable
          onPress={onAddPress}
          accessibilityRole="button"
          accessibilityLabel={addLabel || `Add ${title}`}
          className={`h-10 rounded-md bg-primary items-center justify-center shadow-sm ${addLabel ? 'flex-row px-3 gap-1.5' : 'w-10'}`}
        >
          <MaterialIcons name="add" size={20} color="white" />
          {!!addLabel && <Text className="text-white text-xs font-semibold">{addLabel}</Text>}
        </Pressable>
      )}
      {menu && <ListMenu menu={menu} />}
      </View>
    </View>
  );
};

export default ListPageHeader;
