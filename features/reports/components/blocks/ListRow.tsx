import React from 'react';
import { View, Text } from 'react-native';
import { colors as palette } from '@/lib/colors';

const ListRow: React.FC<{
  rank?: number;
  title: string;
  sub?: string;
  value: string;
  valueColor?: string;
  last?: boolean;
  children?: React.ReactNode;
}> = ({ rank, title, sub, value, valueColor = palette.slate[900], last, children }) => (
  <View className={`py-3 ${last ? '' : 'border-b border-slate-100'}`}>
    <View className="flex-row items-center">
      {rank !== undefined && (
        <View className="w-7 h-7 rounded-full bg-primary/10 items-center justify-center mr-3">
          <Text className="text-xs font-bold text-primary">{rank}</Text>
        </View>
      )}
      <View className="flex-1 pr-3">
        <Text className="text-ink font-semibold" numberOfLines={1}>
          {title}
        </Text>
        {!!sub && (
          <Text className="text-xs text-icon mt-0.5" numberOfLines={1}>
            {sub}
          </Text>
        )}
      </View>
      <Text className="font-bold" style={{ color: valueColor }}>
        {value}
      </Text>
    </View>
    {children && <View className="mt-2">{children}</View>}
  </View>
);

/* ───────────── screen ───────────── */

export default ListRow;
