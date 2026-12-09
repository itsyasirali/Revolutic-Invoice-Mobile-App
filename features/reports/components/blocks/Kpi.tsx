import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const Kpi: React.FC<{
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  caption?: string;
}> = ({ label, value, icon, color, caption }) => (
  <View className="flex-1 bg-white rounded-md border border-slate-200 shadow-sm p-4">
    <View className="flex-row items-center justify-between mb-3">
      <Text className="text-xs font-semibold text-muted uppercase tracking-wide flex-1" numberOfLines={1}>
        {label}
      </Text>
      <View className="w-8 h-8 rounded-full items-center justify-center" style={{ backgroundColor: `${color}1A` }}>
        <Ionicons name={icon} size={16} color={color} />
      </View>
    </View>
    <Text className="text-xl font-bold text-slate-900" numberOfLines={1} adjustsFontSizeToFit>
      {value}
    </Text>
    {!!caption && <Text className="text-[11px] text-icon mt-1">{caption}</Text>}
  </View>
);

export default Kpi;
