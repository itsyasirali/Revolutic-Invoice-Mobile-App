import React from 'react';
import { View, Text } from 'react-native';

const Section: React.FC<{ title: string; hint?: string; right?: React.ReactNode; children: React.ReactNode }> = ({
  title,
  hint,
  right,
  children,
}) => (
  <View className="bg-white rounded-md border border-slate-200 shadow-sm p-4 mb-4">
    <View className="flex-row items-start justify-between mb-3">
      <View className="flex-1 pr-2">
        <Text className="text-base font-bold text-ink">{title}</Text>
        {!!hint && <Text className="text-xs text-icon mt-0.5">{hint}</Text>}
      </View>
      {right}
    </View>
    {children}
  </View>
);

export default Section;
