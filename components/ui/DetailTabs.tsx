import React from 'react';
import { View, Text, Pressable } from 'react-native';

export interface DetailTab {
  key: string;
  label: string;
}

/** Pill tabs for every detail screen, same style as the Total Revenue Week / Month / Year pills. */
const DetailTabs: React.FC<{ tabs: DetailTab[]; active: string; onChange: (key: string) => void }> = ({
  tabs,
  active,
  onChange,
}) => (
  <View className="bg-white px-4 py-3 border-b border-slate-200">
    <View className="flex-row items-center bg-slate-100 rounded-full p-[3px] border border-slate-200">
      {tabs.map((tab) => {
        const isActive = active === tab.key;
        return (
          <Pressable
            key={tab.key}
            onPress={() => onChange(tab.key)}
            className={`flex-1 items-center justify-center py-2 rounded-full ${isActive ? 'bg-primary' : ''}`}
          >
            <Text className={`text-[13px] ${isActive ? 'font-bold text-white' : 'font-medium text-muted'}`} numberOfLines={1}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  </View>
);

export default DetailTabs;
