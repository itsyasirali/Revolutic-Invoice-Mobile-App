import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors as palette } from '@/lib/colors';

const Empty: React.FC<{ icon?: keyof typeof Ionicons.glyphMap; text: string }> = ({
  icon = 'file-tray-outline',
  text,
}) => (
  <View className="items-center py-6">
    <Ionicons name={icon} size={30} color={palette.line} />
    <Text className="text-icon mt-2 text-sm">{text}</Text>
  </View>
);

export default Empty;
