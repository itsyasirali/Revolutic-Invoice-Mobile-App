import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/lib/colors';
import type { FormProps } from '@/features/auth/types';

const Header = ({ form }: FormProps) => {
  return (
    <View className="items-center px-6 pb-10 bg-primary rounded-b-3xl" style={{ paddingTop: form.insets.top + 28 }}>
      {/* The intro mark on a white disc with soft rings around it */}
      <View className="w-28 h-28 rounded-full bg-white/20 items-center justify-center">
        <View className="w-24 h-24 rounded-full bg-white/30 items-center justify-center">
          <View className="w-20 h-20 rounded-full bg-white items-center justify-center">
            <Ionicons name="receipt-outline" size={38} color={colors.primary} />
          </View>
        </View>
      </View>
      <Text className="text-white text-2xl font-extrabold mt-3 tracking-wide">InvoiceSmarty</Text>
      <Text className="text-white/85 text-sm mt-1 text-center">{form.subtitle}</Text>
    </View>
  );
};

export default Header;
