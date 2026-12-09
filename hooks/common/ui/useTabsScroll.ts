import { useEffect, useRef } from 'react';
import type { LayoutChangeEvent, ScrollView } from 'react-native';

/** Keeps the active tab centered in a sideways scrolling tab bar */
const useTabsScroll = (active: string) => {
  const scrollRef = useRef<ScrollView>(null);
  const tabLayouts = useRef<Record<string, { x: number; width: number }>>({});
  const barWidth = useRef(0);

  const scrollToActive = () => {
    const layout = tabLayouts.current[active];
    if (!layout || !barWidth.current) return;
    scrollRef.current?.scrollTo({ x: Math.max(0, layout.x - (barWidth.current - layout.width) / 2), animated: true });
  };

  useEffect(scrollToActive, [active]);

  const handleBarLayout = (event: LayoutChangeEvent) => {
    barWidth.current = event.nativeEvent.layout.width;
  };

  const handleTabLayout = (key: string) => (event: LayoutChangeEvent) => {
    const { x, width } = event.nativeEvent.layout;
    tabLayouts.current[key] = { x, width };
  };

  return { scrollRef, handleBarLayout, handleTabLayout };
};

export default useTabsScroll;
