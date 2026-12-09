import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/lib/colors';
import type { FormProps } from '@/features/auth/types';

const Header = ({ form }: FormProps) => {
  return (
    <View className="items-center px-6 pb-10 bg-primary rounded-b-3xl" style={{ paddingTop: form.insets.top + 28 }}>
      {/* Same mark as the intro screen, in reverse colours for the blue header */}
      <View className="w-20 h-20 rounded-2xl bg-white items-center justify-center">
        <Ionicons name="receipt-outline" size={40} color={colors.primary} />
      </View>
      <Text className="text-white text-2xl font-extrabold mt-3 tracking-wide">InvoiceSmarty</Text>
      <Text className="text-white/85 text-sm mt-1 text-center">{form.subtitle}</Text>
    </View>
  );
};

export default Header;
