import type { TemplateListItem } from './template';

export interface UseTemplatesListReturn {
    templates: TemplateListItem[];
    loading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}
