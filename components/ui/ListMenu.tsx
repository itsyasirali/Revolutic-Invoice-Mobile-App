import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import StandardModal from '@/components/ui/StandardModal';
import type { ListMenuProps } from '@/types/hooks';
import { colors } from '@/lib/colors';

/** Sort button of a list screen: opens the sort fields in a bottom sheet, a second tap flips the direction */
const ListMenu: React.FC<{ menu: ListMenuProps }> = ({ menu }) => {
  const [open, setOpen] = useState(false);
  const activeSort = menu.sort.active;

  const close = () => setOpen(false);

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        accessibilityLabel="Sort"
        className="w-10 h-10 rounded-md bg-white border border-slate-200 items-center justify-center ml-2 active:bg-slate-50"
      >
        <Ionicons name="swap-vertical-outline" size={20} color={activeSort ? colors.primary : colors.slate[600]} />
      </Pressable>

      <StandardModal visible={open} onClose={close} height="auto">
        <View className="px-5 pt-8 pb-4">
          <Text className="text-lg font-bold text-ink mb-3">Sort by</Text>
          {menu.sort.options.map((o) => {
            const active = activeSort?.value === o.value;
            return (
              <Pressable
                key={o.value}
                onPress={() => {
                  menu.sort.onChange(o.value);
                  close();
                }}
                className={`flex-row items-center px-4 py-3.5 rounded-md border mb-2 ${active ? "border-primary" : "border-slate-200"}`}
              >
                <View className={`w-5 h-5 rounded-full border-2 items-center justify-center ${active ? "border-primary" : "border-slate-300"}`}>
                  {active && <View className="w-2.5 h-2.5 rounded-full bg-primary" />}
                </View>
                <Text className={`flex-1 ml-3 text-base ${active ? "font-bold text-primary" : "text-slate-700"}`}>{o.label}</Text>
                {active && <Ionicons name={activeSort?.dir === "asc" ? "arrow-up" : "arrow-down"} size={18} color={colors.primary} />}
              </Pressable>
            );
          })}
          {activeSort && (
            <Pressable
              onPress={() => {
                menu.sort.onClear();
                close();
              }}
              className="flex-row items-center px-3 py-3.5 mt-1"
            >
              <Text className="flex-1 text-base text-muted">Clear sort</Text>
              <Ionicons name="close-circle-outline" size={18} color={colors.icon} />
            </Pressable>
          )}
        </View>
      </StandardModal>
    </>
  );
};

export default ListMenu;
