import React, { useState } from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { colors } from '@/lib/colors';

interface Props {
  label: string;
  /** "YYYY-MM-DD" in date mode, "HH:mm" in time mode, or empty. */
  value: string;
  onChange: (value: string) => void;
  mode?: 'date' | 'time';
  minimumDate?: Date;
  maximumDate?: Date;
}

/** A field that opens the phone's date or time picker, like the web inputs. */
const DateTimeField: React.FC<Props> = ({ label, value, onChange, mode = 'date', minimumDate, maximumDate }) => {
  const [open, setOpen] = useState(false);
  const isTime = mode === 'time';
  const parsed = value ? new Date(isTime ? `2000-01-01T${value}:00` : `${value}T00:00:00`) : new Date();
  const date = Number.isNaN(parsed.getTime()) ? new Date() : parsed;

  return (
    <View className="mb-5">
      <Text className="text-sm font-semibold mb-2 text-ink">{label}</Text>
      <Pressable onPress={() => setOpen(true)} className="h-14 flex-row items-center justify-between px-3 rounded-md border bg-slate-50 border-slate-200">
        <Text className={value ? 'text-ink text-base' : 'text-muted text-base'}>
          {value ? format(date, isTime ? 'hh:mm a' : 'dd/MM/yyyy') : isTime ? 'Select time' : 'Select date'}
        </Text>
        <Ionicons name={isTime ? 'time-outline' : 'calendar-outline'} size={18} color={colors.primary} />
      </Pressable>
      {open && (
        <DateTimePicker
          value={date}
          mode={mode}
          minimumDate={minimumDate}
          maximumDate={maximumDate}
          onChange={(event, selected) => {
            setOpen(Platform.OS === 'ios' && event.type !== 'dismissed');
            if (event.type !== 'dismissed' && selected) onChange(format(selected, isTime ? 'HH:mm' : 'yyyy-MM-dd'));
          }}
        />
      )}
    </View>
  );
};

export default DateTimeField;
