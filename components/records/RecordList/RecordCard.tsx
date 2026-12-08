import React from 'react';
import { View, Text, Pressable, ScrollView, ActivityIndicator, FlatList, RefreshControl } from 'react-native';

/** Card shell shared by the Projects, Expenses and Quotes lists. */
const RecordCard: React.FC<{
  onPress: () => void;
  initial: string;
  title: string;
  subtitle?: string;
  badge?: { label: string; bg: string; border: string; text: string };
  stats: { label: string; value: string }[];
}> = ({ onPress, initial, title, subtitle, badge, stats }) => (
  <Pressable onPress={onPress} className="bg-white rounded-md mb-4 p-5 shadow-sm elevation-2 border border-slate-200">
    <View className="flex-row items-center justify-between mb-3">
      <View className="flex-row items-center flex-1 pr-2">
        <View className="w-12 h-12 items-center justify-center rounded-full mr-3 bg-primary/10">
          <Text className="text-2xl font-extrabold text-primary">{initial}</Text>
        </View>
        <View className="flex-1">
          <Text className="text-xl font-bold text-ink" numberOfLines={1}>
            {title}
          </Text>
          {!!subtitle && (
            <Text className="text-xs text-icon mt-0.5" numberOfLines={1}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      {badge && (
        <View className={`px-3 py-1 rounded-full border ${badge.bg} ${badge.border}`}>
          <Text className={`text-xs font-bold ${badge.text}`}>{badge.label}</Text>
        </View>
      )}
    </View>
    <View className="mt-4 pt-4 flex-row justify-between border-t border-slate-100">
      {stats.map((s) => (
        <View key={s.label} className="flex-1 pr-2">
          <Text className="text-sm font-bold text-icon">{s.label}</Text>
          <Text className="text-lg font-bold text-ink" numberOfLines={1}>
            {s.value}
          </Text>
        </View>
      ))}
    </View>
  </Pressable>
);

export default RecordCard;
