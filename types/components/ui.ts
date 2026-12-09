import type React from 'react';
import type { DimensionValue, TextInputProps } from 'react-native';

export interface AvatarProps {
  image?: string | null;
  name: string;
  size?: number;
  /** "primary": blue circle with a white initial. "white": white circle with a blue initial (for blue backgrounds). */
  variant?: 'primary' | 'white';
  /** Adds a white ring (for use on a blue background). */
  ring?: boolean;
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

export interface DropdownOption {
  label: string;
  value: string | number;
  sublabel?: string;
  badge?: string;
  /** Letter shown in a round avatar before the label */
  initials?: string;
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
    height?: DimensionValue;
}
