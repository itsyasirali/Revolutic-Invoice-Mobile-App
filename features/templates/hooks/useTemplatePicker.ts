import { useState } from 'react';
import type { TemplatePickerProps } from '@/features/templates/types/props';

/** Open state and the chosen option of a template picker */
const useTemplatePicker = (options: TemplatePickerProps['options'], value: TemplatePickerProps['value']) => {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => String(o.value) === String(value));

  return { open, setOpen, selected };
};

export default useTemplatePicker;
