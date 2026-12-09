import React from "react";
import { View, Text, Pressable, TextInput } from "react-native";
import { MaterialIcons, Ionicons } from "@expo/vector-icons";
import useSidebar from "@/components/providers/SidebarContext/useSidebar";
import ListMenu from "@/components/ui/ListMenu";
import useHeaderSearch from "@/hooks/common/ui/useHeaderSearch";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from '@/lib/colors';
import type { ListPageHeaderProps } from '@/types/components/records';

const noop = () => undefined;

const ListPageHeader: React.FC<ListPageHeaderProps> = ({
  title,
  onAddPress,
  addLabel,
  actions,
  search,
  menu,
  showBackButton = true,
  onBackPress,
}) => {
  const insets = useSafeAreaInsets();
  const { openSidebar } = useSidebar();
  const { isVisible, handleOpen, handleClose } = useHeaderSearch(search?.value ?? "", search?.onChange ?? noop);

  // Root lists open the sidebar; pass onBackPress to get a back arrow instead.
  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      openSidebar();
    }
  };

  if (search && isVisible) {
    return (
      <View className="flex-row items-center px-4 pb-1 bg-background" style={{ paddingTop: insets.top + 3 }}>
        <View className="flex-1 flex-row items-center h-12 bg-white border border-slate-200 rounded-md px-3">
          <Ionicons name="search" size={20} color={colors.icon} />
          <TextInput
            autoFocus
            value={search.value}
            onChangeText={search.onChange}
            placeholder={search.placeholder}
            placeholderTextColor={colors.icon}
            returnKeyType="search"
            className="flex-1 mx-2 text-base text-ink"
          />
          <Pressable onPress={handleClose} accessibilityLabel="Close search" hitSlop={8}>
            <Ionicons name="close-circle" size={20} color={colors.icon} />
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View
      className="flex-row items-center justify-between px-4 pb-1 bg-background"
      style={{ paddingTop: insets.top + 3 }}
    >
      <View className="flex-row items-center flex-1 h-12 mr-2">
        {showBackButton && (
          <Pressable
            onPress={handleBack}
            className="mr-2.5 p-1.5 -ml-1.5 rounded-full active:bg-slate-200"
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <MaterialIcons name={onBackPress ? "arrow-back" : "menu"} size={24} color={colors.ink} />
          </Pressable>
        )}
        <Text className="text-2xl font-bold text-ink flex-1" numberOfLines={1}>
          {title}
        </Text>
      </View>
      <View className="flex-row items-center">
        {actions}
        {search && (
          <Pressable
            onPress={handleOpen}
            accessibilityLabel="Search"
            className="w-10 h-10 rounded-md bg-white border border-slate-200 items-center justify-center active:bg-slate-50"
          >
            <Ionicons name="search" size={20} color={colors.slate[600]} />
          </Pressable>
        )}
        {menu && <ListMenu menu={menu} />}
        {onAddPress && (
          <Pressable
            onPress={onAddPress}
            accessibilityRole="button"
            accessibilityLabel={addLabel || `Add ${title}`}
            className={`h-10 rounded-md bg-primary items-center justify-center shadow-sm ml-2 ${addLabel ? 'flex-row px-3 gap-1.5' : 'w-10'}`}
          >
            <MaterialIcons name="add" size={20} color="white" />
            {!!addLabel && <Text className="text-white text-xs font-semibold">{addLabel}</Text>}
          </Pressable>
        )}
      </View>
    </View>
  );
};

export default ListPageHeader;
