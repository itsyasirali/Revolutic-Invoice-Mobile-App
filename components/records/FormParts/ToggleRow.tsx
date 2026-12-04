import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import AppSwitch from '@/components/ui/AppSwitch';

const ToggleRow: React.FC<{ label: string; value: boolean; onChange: (v: boolean) => void }> = ({
  label,
  value,
  onChange,
}) => (
  <View className="flex-row items-center justify-between mb-5">
    <Text className="text-sm font-semibold text-ink">{label}</Text>
    <AppSwitch value={value} onValueChange={onChange} />
  </View>
);

export default ToggleRow;
