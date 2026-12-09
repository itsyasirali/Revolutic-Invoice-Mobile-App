import React from 'react';
import { View, Text, Pressable } from 'react-native';
import StandardModal from '@/components/ui/StandardModal';
import { RANGES } from '@/features/reports/helpers/constants';

/** Bottom sheet to choose the report period */
const PeriodSheet: React.FC<{
  visible: boolean;
  range: string;
  onSelect: (value: string) => void;
  onClose: () => void;
}> = ({ visible, range, onSelect, onClose }) => (
  <StandardModal visible={visible} onClose={onClose} height="auto">
    <View className="px-5 pt-8 pb-4">
      <Text className="text-lg font-bold text-ink mb-3">Period</Text>
      {RANGES.map((r) => {
        const active = r.value === range;
        return (
          <Pressable
            key={r.value}
            onPress={() => {
              onSelect(r.value);
              onClose();
            }}
            className={`flex-row items-center px-4 py-3.5 rounded-md border mb-2 ${active ? 'border-primary' : 'border-slate-200'}`}
          >
            <View className={`w-5 h-5 rounded-full border-2 items-center justify-center ${active ? 'border-primary' : 'border-slate-300'}`}>
              {active && <View className="w-2.5 h-2.5 rounded-full bg-primary" />}
            </View>
            <Text className={`flex-1 ml-3 text-base ${active ? 'font-bold text-primary' : 'text-slate-700'}`}>{r.label}</Text>
          </Pressable>
        );
      })}
    </View>
  </StandardModal>
);

export default PeriodSheet;
