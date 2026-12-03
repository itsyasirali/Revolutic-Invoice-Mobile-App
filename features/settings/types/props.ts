import type { Ionicons } from '@expo/vector-icons';
import type React from 'react';

export type IconName = keyof typeof Ionicons.glyphMap;

export interface RowProps {
  icon: IconName;
  color?: string;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  loading?: boolean;
  /** Trailing control instead of the chevron (e.g. a switch). */
  right?: React.ReactNode;
  disabled?: boolean;
  last?: boolean;
}
