import type { OrganizationData } from '@/features/organization/types/organization';

export interface LabelProps {
  text: string;
  required?: boolean;
}

export interface OrganizationFormProps {
  onCancel: () => void;
  onSuccess?: (() => void) | undefined;
  organization?: OrganizationData | null;
}
