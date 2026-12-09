import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/lib/colors';
import type { DropdownOption } from '@/types/components/ui';

/** One option row in the dropdown list */
const DropdownItemRow = React.memo(
  ({
    item,
    isSelected,
    onPress,
  }: {
    item: DropdownOption;
    isSelected: boolean;
    onPress: (item: DropdownOption) => void;
  }) => {
    return (
      <Pressable
        onPress={() => onPress(item)}
        className={`flex-row items-center justify-between px-4 py-3.5 border-b border-slate-100 active:bg-slate-100 ${
          isSelected ? "bg-primary/5" : "bg-white"
        }`}
      >
        {item.initials ? (
          <View className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center mr-3">
            <Text className="text-base font-bold text-primary">{item.initials}</Text>
          </View>
        ) : null}
        <View className="flex-1 mr-3">
          <View className="flex-row items-center">
            <Text
              className={`text-[15px] ${
                isSelected
                  ? "font-bold text-primary"
                  : "font-medium text-ink"
              }`}
              numberOfLines={1}
            >
              {item.label}
            </Text>
            {item.badge && (
              <View className="ml-2 px-2 py-0.5 rounded-full bg-slate-100">
                <Text className="text-[11px] font-semibold text-slate-600">
                  {item.badge}
                </Text>
              </View>
            )}
          </View>
          {item.sublabel ? (
            <Text className="text-xs text-icon mt-0.5" numberOfLines={1}>
              {item.sublabel}
            </Text>
          ) : null}
        </View>

        {isSelected ? (
          <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
        ) : (
          <Ionicons name="chevron-forward" size={16} color={colors.line} />
        )}
      </Pressable>
    );
  },
);
DropdownItemRow.displayName = "DropdownItemRow";

export default DropdownItemRow;
