import React from 'react';
import { View, Text } from 'react-native';
import InputField from '@/components/ui/InputField';
import sanitizeAmount from '@/lib/utils/money/sanitizeAmount';

interface AmountInputRowProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  widthClass?: string;
}

/** Label with a small right-aligned numeric input */
const AmountInputRow: React.FC<AmountInputRowProps> = ({ label, value, onChange, placeholder, widthClass = 'w-20' }) => (
  <View className="flex-row justify-between items-center mb-2">
    <Text className="text-gray-500 text-sm font-semibold">{label}</Text>
    <View className={widthClass}>
      <InputField
        label=""
        value={value}
        onChangeText={(v) => onChange(sanitizeAmount(v))}
        keyboardType="decimal-pad"
        placeholder={placeholder}
        containerStyle="mb-0"
        inputStyle="text-right py-1 px-2 h-10"
      />
    </View>
  </View>
);

export default AmountInputRow;
