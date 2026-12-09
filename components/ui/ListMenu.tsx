import React, { useState } from 'react';
import { View, Text, Pressable, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { ListMenuProps } from '@/types/hooks';
import { colors } from '@/lib/colors';

/** Sort button of a list screen: opens a dropdown of sort fields, a second tap flips the direction */
const ListMenu: React.FC<{ menu: ListMenuProps }> = ({ menu }) => {
  const insets = useSafeAreaInsets();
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

      <Modal visible={open} transparent animationType="fade" onRequestClose={close}>
        <Pressable style={{ flex: 1, backgroundColor: colors.scrim }} onPress={close}>
          <View
            className="absolute right-3 bg-white rounded-md shadow-xl border border-slate-200 min-w-[260px] overflow-hidden"
            style={{ top: insets.top + 8 }}
          >
            <Text className="px-4 pt-3.5 pb-2 text-xs font-bold uppercase tracking-wider text-muted">Sort by</Text>
            {menu.sort.options.map((o) => {
              const active = activeSort?.value === o.value;
              return (
                <Pressable
                  key={o.value}
                  onPress={() => {
                    menu.sort.onChange(o.value);
                    close();
                  }}
                  className={`flex-row items-center px-4 py-3 border-t border-slate-50 ${active ? 'bg-primary/10' : ''}`}
                >
                  <Text className={`flex-1 text-[15px] ${active ? 'font-bold text-primary' : 'text-slate-700'}`}>{o.label}</Text>
                  {active && <Ionicons name={activeSort?.dir === 'asc' ? 'arrow-up' : 'arrow-down'} size={16} color={colors.primary} />}
                </Pressable>
              );
            })}
            {activeSort && (
              <Pressable
                onPress={() => {
                  menu.sort.onClear();
                  close();
                }}
                className="flex-row items-center px-4 py-3 border-t border-slate-50"
              >
                <Text className="flex-1 text-[15px] text-muted">Clear sort</Text>
                <Ionicons name="close-circle-outline" size={16} color={colors.icon} />
              </Pressable>
            )}
          </View>
        </Pressable>
      </Modal>
    </>
  );
};

export default ListMenu;
