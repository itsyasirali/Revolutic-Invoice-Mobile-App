import React from 'react';
import { View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/lib/colors';
import type useSelection from '@/hooks/common/ui/useSelection';

/** Lays a tick over a list card while selecting, so tapping picks it instead of opening it. */
const Selectable: React.FC<{ selection: ReturnType<typeof useSelection>; id: number | string; children: React.ReactNode }> = ({
  selection,
  id,
  children,
}) => (
  <View>
    {children}
    {selection.selecting && (
      <Pressable
        onPress={() => selection.toggle(id)}
        className="absolute inset-0 items-end p-2"
        accessibilityRole="checkbox"
        accessibilityState={{ checked: selection.has(id) }}
      >
        <View className="bg-white rounded-full">
          <Ionicons name={selection.has(id) ? 'checkmark-circle' : 'ellipse-outline'} size={26} color={colors.primary} />
        </View>
      </Pressable>
    )}
  </View>
);

export default Selectable;

/** Wraps a list's renderItem so every card can be ticked. */
export const selectable =
  <T,>(selection: ReturnType<typeof useSelection>, render: (arg: T) => React.ReactElement) =>
  (arg: T) => {
    const record = ((arg as any).item ?? arg) as { id: number | string };
    return (
      <Selectable selection={selection} id={record.id}>
        {render(arg)}
      </Selectable>
    );
  };
