import type { Ionicons, MaterialIcons } from '@expo/vector-icons';
import type { OrganizationData } from '@/features/organization/types/organization';
import type React from 'react';
import type { ListMenuProps } from '@/types/hooks';
import type { TextInputProps } from 'react-native';

export interface NavItem {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  path: string;
  /** Highlight this item for every screen under this prefix (e.g. details screens). */
  matches?: string;
}

export interface OrganizationContextType {
  organization: OrganizationData | null;
  organizations: OrganizationData[];
  loading: boolean;
  isSwitching: boolean;
  hasOrganization: boolean;
  fetchOrganization: () => Promise<OrganizationData | null>;
  switchOrganization: (orgId: number) => Promise<boolean>;
  refreshOrganizations: () => Promise<void>;
  setOrganization: React.Dispatch<React.SetStateAction<OrganizationData | null>>;
  setOrganizations: React.Dispatch<React.SetStateAction<OrganizationData[]>>;
}

export interface SidebarContextValue {
  open: boolean;
  openSidebar: () => void;
  closeSidebar: () => void;
}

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

export interface AvatarProps {
  image?: string | null;
  name: string;
  size?: number;
  /** "primary": blue circle with a white initial. "white": white circle with a blue initial (for blue backgrounds). */
  variant?: 'primary' | 'white';
  /** Adds a white ring (for use on a blue background). */
  ring?: boolean;
}

export interface DetailPageHeaderProps {
  title?: string;
  onBack: () => void;
  onEdit?: () => void;
  onMenu?: () => void;
  rightAction?: React.ReactNode;
}

export interface DownloadPopInProps {
    visible: boolean;
    fileName: string;
    onHide: () => void;
}

export interface InputFieldProps extends TextInputProps {
    label?: string;
    error?: string;
    containerStyle?: string;
    inputStyle?: string;
    labelStyle?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

export interface ListPageHeaderProps {
  title: string;
  onAddPress: () => void;
  /** The "..." menu (sort, import, export, refresh), shown next to the add button. */
  menu?: ListMenuProps;
  showBackButton?: boolean;
  onBackPress?: () => void;
}

export interface DropdownOption {
  label: string;
  value: string | number;
  sublabel?: string;
  badge?: string;
}

export interface SearchableDropdownProps {
  label?: string;
  placeholder?: string;
  value?: string | number | null;
  options: DropdownOption[];
  onSelect: (option: DropdownOption) => void;
  error?: string;
  containerStyle?: string;
  disabled?: boolean;
  searchPlaceholder?: string;
  emptyMessage?: string;
  modalTitle?: string;
  leftIcon?: React.ReactNode;
  clearable?: boolean;
  onClear?: () => void;
  /** Lets the user add a value that is not in the list. */
  onCreate?: (term: string) => void;
}

export interface StandardButtonProps {
  onPress: () => void;
  title: string;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  textClassName?: string;
}

export interface StandardModalProps {
    visible: boolean;
    onClose: () => void;
    children: React.ReactNode;
    animationType?: 'slide' | 'fade' | 'none';
    height?: string | number;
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
