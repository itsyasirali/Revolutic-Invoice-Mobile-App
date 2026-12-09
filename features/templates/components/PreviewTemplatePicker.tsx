import React from 'react';
import { View } from 'react-native';
import TemplatePicker from '@/features/templates/components/TemplatePicker';
import usePreviewTemplatePicker from '@/features/templates/hooks/usePreviewTemplatePicker';
import type { Template } from '@/features/templates/types/template/template';

interface Props {
  /** The document's template (id or loaded object); the default one is used when empty. */
  templateId: string | number | { id?: string | number } | null | undefined;
  /** `chosen` is true only when the user picked it here. */
  onChange: (template: Template, chosen: boolean) => void;
}

/** Template choice on a document preview. */
const PreviewTemplatePicker: React.FC<Props> = ({ templateId, onChange }) => {
  const { current, templates } = usePreviewTemplatePicker(templateId, onChange);

  if (!current) return null;

  return (
    <View className="bg-white px-4 py-2 border-b border-slate-200">
      <TemplatePicker
        value={current.id}
        options={templates.map((t) => ({
          label: t.name || 'Unnamed Template',
          value: t.id,
          sublabel: t.paperSize ? `${t.paperSize} • ${t.orientation || 'Portrait'}` : undefined,
          badge: t.isDefault ? 'Default' : undefined,
          swatch: t.raw?.primaryColor,
        }))}
        onSelect={(option) => {
          const picked = templates.find((t) => String(t.id) === String(option.value));
          if (picked) onChange(picked.raw, true);
        }}
      />
    </View>
  );
};

export default PreviewTemplatePicker;
