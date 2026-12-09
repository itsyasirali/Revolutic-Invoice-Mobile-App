import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { TABS } from '@/features/reports/helpers/constants';

/** Underlined report tabs on a white bar, scrolling sideways when they do not fit */
const ReportTabs: React.FC<{ tab: string; onChange: (key: string) => void }> = ({ tab, onChange }) => (
  <View className="bg-white border-b border-slate-200 w-full">
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 8 }}>
      {TABS.map((t) => {
        const active = t.key === tab;
        return (
          <Pressable
            key={t.key}
            onPress={() => onChange(t.key)}
            className={`px-4 pt-3.5 pb-3 border-b-2 ${active ? 'border-primary' : 'border-transparent'}`}
          >
            <Text className={`text-[15px] font-semibold ${active ? 'text-primary' : 'text-muted'}`}>{t.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  </View>
);

export default ReportTabs;
