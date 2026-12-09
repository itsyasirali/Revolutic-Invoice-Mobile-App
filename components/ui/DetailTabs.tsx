import React from 'react';
import { View, Text, Pressable } from 'react-native';

export interface DetailTab {
  key: string;
  label: string;
}

const DetailTabs: React.FC<{ tabs: DetailTab[]; active: string; onChange: (key: string) => void }> = ({
  tabs,
  active,
  onChange,
}) => (
  <View className="bg-background px-4 border-b border-slate-200">
    <View className="flex-row">
      {tabs.map((tab) => {
        const isActive = active === tab.key;
        return (
          <Pressable
            key={tab.key}
            onPress={() => onChange(tab.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            className={`flex-1 items-center justify-center py-4 border-b-2 ${
              isActive ? 'border-primary' : 'border-transparent'
            }`}
          >
            <Text className={`text-base ${isActive ? 'font-bold text-primary' : 'font-medium text-muted'}`} numberOfLines={1}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  </View>
);

export default DetailTabs;
