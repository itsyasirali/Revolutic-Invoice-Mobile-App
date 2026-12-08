import React from 'react';
import { ScrollView, Pressable, Text } from 'react-native';

interface Props<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
}

/** One row of choices to switch what a list shows. */
const FilterChips = <T extends string>({ options, value, onChange }: Props<T>) => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} className="grow-0" contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 10 }}>
    {options.map((option) => {
      const active = option === value;
      return (
        <Pressable
          key={option}
          onPress={() => onChange(option)}
          accessibilityRole="button"
          accessibilityState={{ selected: active }}
          className={`px-4 py-2 mr-2 rounded-md border ${active ? 'bg-primary border-primary' : 'bg-white border-slate-200'}`}
        >
          <Text className={`text-sm font-semibold ${active ? 'text-white' : 'text-muted'}`}>{option}</Text>
        </Pressable>
      );
    })}
  </ScrollView>
);

export default FilterChips;
