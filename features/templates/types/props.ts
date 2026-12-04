import type { DropdownOption } from '@/types/components/ui';

export interface TemplateOption extends DropdownOption {
  /** Main template color, shown as a small swatch. */
  swatch?: string;
}

export interface TemplatePickerProps {
  label?: string;
  value: string | number;
  options: TemplateOption[];
  onSelect: (option: TemplateOption) => void;
  disabled?: boolean;
}

export interface DocumentPreviewProps {
  html: string;
}
