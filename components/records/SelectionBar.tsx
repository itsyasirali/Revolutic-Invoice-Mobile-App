import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/lib/colors';
import type useSelection from '@/hooks/common/ui/useSelection';

export interface BulkAction {
  label: string;
  danger?: boolean;
  /** Why the action cannot run on the picked records; empty when it can. */
  blocked?: (ids: number[]) => string;
  run: (ids: number[]) => unknown;
}

interface Props {
  selection: ReturnType<typeof useSelection>;
  actions: BulkAction[];
  onDone?: () => unknown;
}

/** "Select" above a list; while selecting, the actions for the picked records. */
const SelectionBar: React.FC<Props> = ({ selection, actions, onDone }) => {
  const [busy, setBusy] = useState(false);
  const { selecting, ids } = selection;

  if (!selecting) {
    return (
      <View className="flex-row justify-end px-4 pt-2">
        <Pressable onPress={selection.start} hitSlop={8}>
          <Text className="text-primary font-semibold">Select</Text>
        </Pressable>
      </View>
    );
  }

  const execute = async (action: BulkAction) => {
    setBusy(true);
    try {
      await action.run(ids);
      selection.stop();
    } catch (e: any) {
      Alert.alert('Error', e?.response?.data?.message || 'The action failed');
    } finally {
      setBusy(false);
      await onDone?.();
    }
  };

  const press = (action: BulkAction) => {
    const reason = action.blocked?.(ids);
    if (reason) return Alert.alert(action.label, reason);
    if (!action.danger) return execute(action);
    Alert.alert(action.label, `${action.label} ${ids.length} selected record(s)?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: action.label, style: 'destructive', onPress: () => execute(action) },
    ]);
  };

  return (
    <View className="bg-white border-y border-slate-200 px-4 py-2">
      <View className="flex-row items-center justify-between mb-1">
        <Text className="font-semibold text-ink">{ids.length} selected</Text>
        {busy ? (
          <ActivityIndicator size="small" color={colors.primary} />
        ) : (
          <Pressable onPress={selection.stop} hitSlop={8} accessibilityLabel="Stop selecting">
            <Ionicons name="close" size={22} color={colors.icon} />
          </Pressable>
        )}
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {actions.map((action) => (
          <Pressable
            key={action.label}
            onPress={() => press(action)}
            disabled={busy || ids.length === 0}
            className={`px-4 py-2 mr-2 rounded-md border ${action.danger ? 'border-danger' : 'border-primary'} ${ids.length === 0 ? 'opacity-40' : ''}`}
          >
            <Text className={`font-semibold ${action.danger ? 'text-danger-dark' : 'text-primary'}`}>{action.label}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

export default SelectionBar;
