import React from 'react';
import { Switch } from 'react-native';
import { colors } from '@/lib/colors';

/**
 * App-wide toggle in the brand blue. Android paints the thumb in the system
 * accent colour (green on many phones) unless the thumb colour is set.
 */
const AppSwitch: React.FC<{ value: boolean; onValueChange: (v: boolean) => void; disabled?: boolean }> = ({
  value,
  onValueChange,
  disabled,
}) => (
  <Switch
    value={value}
    onValueChange={onValueChange}
    disabled={disabled}
    trackColor={{ false: colors.line, true: colors.primarySoft }}
    thumbColor={value ? colors.primary : colors.slate[50]}
    ios_backgroundColor={colors.line}
  />
);

export default AppSwitch;
