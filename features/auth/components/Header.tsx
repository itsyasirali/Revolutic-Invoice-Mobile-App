import React from 'react';
import { Text, View } from 'react-native';
import Svg, { Circle, Polyline } from 'react-native-svg';
import { colors } from '@/lib/colors';
import type { FormProps } from '@/features/auth/types';

const DOTS = [
  { x: 21, y: 8, r: 2.4 },
  { x: 29, y: 8, r: 2.4 },
  { x: 17, y: 16, r: 2.4 },
  { x: 25, y: 16, r: 3 },
  { x: 33, y: 16, r: 2.4 },
  { x: 13, y: 24, r: 3.2 },
  { x: 37, y: 24, r: 3.2 },
];

const Header = ({ form }: FormProps) => {
  return (
    <View className="items-center px-6 pb-10 bg-primary rounded-b-3xl" style={{ paddingTop: form.insets.top + 28 }}>
      {/* Soft rings around a white disc with the network mark */}
      <View className="w-28 h-28 rounded-full bg-white/20 items-center justify-center">
        <View className="w-24 h-24 rounded-full bg-white/30 items-center justify-center">
          <View className="w-20 h-20 rounded-full bg-white items-center justify-center">
            <Svg width={50} height={36} viewBox="0 0 50 36">
              <Polyline
                points="13,24 25,16 31,24 37,24"
                fill="none"
                stroke={colors.primary}
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {DOTS.map((dot) => (
                <Circle key={`${dot.x}-${dot.y}`} cx={dot.x} cy={dot.y} r={dot.r} fill={colors.primary} />
              ))}
            </Svg>
          </View>
        </View>
      </View>
      <Text className="text-white text-2xl font-extrabold mt-3 tracking-wide">InvoiceSmarty</Text>
      <Text className="text-white/85 text-sm mt-1 text-center">{form.subtitle}</Text>
    </View>
  );
};

export default Header;
