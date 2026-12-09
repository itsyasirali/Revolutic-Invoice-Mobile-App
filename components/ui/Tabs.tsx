import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import useTabsScroll from '@/hooks/common/ui/useTabsScroll';

const MAX_EQUAL_TABS = 3;

/** Shared tab bar: white bar, blue underline on the active tab, scrolls sideways when crowded */
const Tabs = <K extends string>({
  tabs,
  active,
  onChange,
  background = 'white',
}: {
  tabs: readonly { key: K; label: string }[];
  active: K;
  onChange: (key: K) => void;
  background?: 'gray' | 'white';
}) => {
  const { scrollRef, handleBarLayout, handleTabLayout } = useTabsScroll(active);
  const isEqual = tabs.length <= MAX_EQUAL_TABS;

  const items = tabs.map((tab) => {
    const isActive = tab.key === active;
    return (
      <Pressable
        key={tab.key}
        onPress={() => onChange(tab.key)}
        onLayout={handleTabLayout(tab.key)}
        accessibilityRole="tab"
        accessibilityState={{ selected: isActive }}
        className={`items-center justify-center min-h-[66px] px-5 border-b-2 ${isEqual ? 'flex-1' : ''} ${
          isActive ? 'border-primary' : 'border-transparent'
        }`}
      >
        <Text className={`text-lg ${isActive ? 'font-bold text-primary' : 'font-medium text-muted'}`} numberOfLines={1}>
          {tab.label}
        </Text>
      </Pressable>
    );
  });

  return (
    <View className={`${background === 'gray' ? 'bg-background' : 'bg-white'} border-b border-slate-200 w-full`} onLayout={handleBarLayout}>
      {isEqual ? (
        <View className="flex-row">{items}</View>
      ) : (
        <ScrollView ref={scrollRef} horizontal showsHorizontalScrollIndicator={false}>
          {items}
        </ScrollView>
      )}
    </View>
  );
};

export default Tabs;
