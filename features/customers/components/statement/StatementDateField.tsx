import React, { useState } from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { colors } from '@/lib/colors';

interface Props {
  label: string;
  value: string; // YYYY-MM-DD or empty
  onChange: (value: string) => void;
  minimumDate?: Date;
  maximumDate?: Date;
}

const StatementDateField = ({ label, value, onChange, minimumDate, maximumDate }: Props) => {
  const [open, setOpen] = useState(false);
  const date = value ? new Date(`${value}T00:00:00`) : new Date();

  return (
    <View>
      <Text className="text-sm font-semibold mb-2 text-ink">{label}</Text>
      <Pressable onPress={() => setOpen(true)} className="h-14 flex-row items-center justify-between px-3 rounded-md border bg-slate-50 border-slate-200">
        <Text className={value ? 'text-ink text-base' : 'text-muted text-base'}>
          {value ? format(date, 'dd/MM/yyyy') : 'Select date'}
        </Text>
        <Ionicons name="calendar-outline" size={18} color={colors.primary} />
      </Pressable>
      {open && (
        <DateTimePicker
          value={date}
          mode="date"
          minimumDate={minimumDate}
          maximumDate={maximumDate}
          onChange={(event, selected) => {
            setOpen(Platform.OS === 'ios' && event.type !== 'dismissed');
            if (event.type !== 'dismissed' && selected) onChange(format(selected, 'yyyy-MM-dd'));
          }}
        />
      )}
    </View>
  );
};

export default StatementDateField;
