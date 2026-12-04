import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';

/** Horizontal single-choice chips (used for status, billing method, payment method). */
const ChipSelect: React.FC<{
  label: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}> = ({ label, options, value, onChange }) => (
  <View className="mb-5">
    <Text className="text-sm font-semibold mb-2 text-ink">{label}</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View className="flex-row">
        {options.map((o) => (
          <Pressable
            key={o}
            onPress={() => onChange(o)}
            className={`px-4 py-2.5 rounded-md mr-2 border ${value === o ? 'bg-primary border-primary' : 'bg-white border-slate-200'}`}
          >
            <Text className={`font-semibold ${value === o ? 'text-white' : 'text-slate-600'}`}>{o}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  </View>
);

export default ChipSelect;
