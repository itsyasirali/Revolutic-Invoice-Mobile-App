import type { Ionicons } from '@expo/vector-icons';

export interface Slide {
  key: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  text: string;
}
