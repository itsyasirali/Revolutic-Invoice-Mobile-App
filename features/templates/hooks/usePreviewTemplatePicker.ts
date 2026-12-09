import { useEffect } from 'react';
import useTemplatesList from '@/features/templates/hooks/useTemplatesList';
import refId from '@/features/invoices/helpers/refId';
import type { Template } from '@/features/templates/types/template/template';

/** The template shown on a preview: the document's own, else the default */
const usePreviewTemplatePicker = (
  templateId: string | number | { id?: string | number } | null | undefined,
  onChange: (template: Template, chosen: boolean) => void,
) => {
  const { templates } = useTemplatesList();
  const id = refId(templateId);
  const current =
    templates.find((t) => String(t.id) === String(id)) ?? templates.find((t) => t.isDefault) ?? templates[0];

  // Renders the preview with the document's own template as soon as the list arrives
  useEffect(() => {
    if (current) onChange(current.raw, false);
  }, [current?.id]);

  return { current, templates };
};

export default usePreviewTemplatePicker;
