import React from 'react';
import { Image, Text, View } from 'react-native';
import type { FormProps } from '@/features/auth/types';

const Header = ({ form }: FormProps) => {
  return (
    <View className="items-center px-6 pb-14" style={{ paddingTop: form.insets.top + 28 }}>
      <Image source={require('../../../assets/images/adaptive-icon.png')} style={{ width: 84, height: 84 }} resizeMode="contain" />
      <Text className="text-white text-2xl font-extrabold mt-2 tracking-wide">InvoiceSmarty</Text>
      <Text className="text-white/85 text-sm mt-1 text-center">{form.subtitle}</Text>
    </View>
  );
};

export default Header;
