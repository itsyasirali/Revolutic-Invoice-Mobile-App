import React from 'react';
import { View } from 'react-native';

const ProgressBar: React.FC<{ pct: number; color: string }> = ({ pct, color }) => (
  <View className="h-2 rounded-full bg-slate-100 overflow-hidden">
    <View
      className="h-full rounded-full"
      style={{ width: `${Math.max(0, Math.min(100, pct))}%`, backgroundColor: color }}
    />
  </View>
);

export default ProgressBar;
