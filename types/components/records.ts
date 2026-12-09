import type { Ionicons, MaterialIcons } from '@expo/vector-icons';
import type React from 'react';
import type { ListMenuProps } from '@/types/hooks';

export interface DetailAction {
  label: string;
  onPress: () => void;
  icon?: keyof typeof MaterialIcons.glyphMap;
  danger?: boolean;
}

export interface RecordDetailsProps {
  title: string;
  loading?: boolean;
  onBack: () => void;
  onEdit?: () => void;
  actions?: DetailAction[];
  stats: { label: string; value: string }[];
  icon: keyof typeof Ionicons.glyphMap;
  name: string;
  badge?: { label: string; bg: string; border: string; text: string };
  description?: string | null;
  rows: { label: string; value?: string | null }[];
  extra?: React.ReactNode;
  footer?: React.ReactNode;
  modals?: React.ReactNode;
}

export interface RecordListProps<T> {
  title: string;
  emptyIcon: keyof typeof MaterialIcons.glyphMap;
  emptyText: string;
  searchPlaceholder: string;
  data: T[];
  loading: boolean;
  refreshing: boolean;
  onRefresh: () => void;
  search: string;
  onSearch: (v: string) => void;
  filters?: { key: string; label: string }[];
  filter?: string;
  onFilter?: (k: string) => void;
  onAdd: () => void;
  menu?: ListMenuProps;
  renderItem: (item: T) => React.ReactElement;
  keyOf: (item: T) => string;
  /** Optional block shown between the filters and the list (e.g. the timer). */
  header?: React.ReactNode;
  children?: React.ReactNode;
}

export interface DetailPageHeaderProps {
  title?: string;
  onBack: () => void;
  onEdit?: () => void;
  onMenu?: () => void;
  rightAction?: React.ReactNode;
}

export interface ListPageHeaderProps {
  title: string;
  onAddPress?: () => void;
  addLabel?: string;
  /** Extra controls shown on the right, before the add button */
  actions?: React.ReactNode;
  /** The sort menu, shown next to the add button. */
  menu?: ListMenuProps;
  /** Search text; shown by tapping the search icon in the header */
  search?: { value: string; onChange: (text: string) => void; placeholder: string };
  showBackButton?: boolean;
  onBackPress?: () => void;
}

export interface FormShellProps {
  title: string;
  saving: boolean;
  isEditing?: boolean;
  onCancel: () => void;
  onSave: () => void;
  error?: string | null;
  children: React.ReactNode;
}
