import type { OrganizationData } from '@/features/organization/types/organization';

export type ActivePickerType =
  | 'industry'
  | 'location'
  | 'province'
  | 'currency'
  | 'timezone'
  | null;

export interface UseOrganizationFormReturn {
  organizationName: string;
  setOrganizationName: (val: string) => void;
  industry: string;
  setIndustry: (val: string) => void;
  location: string;
  handleLocationChange: (val: string) => void;
  province: string;
  setProvince: (val: string) => void;
  provincesList: string[];
  currency: string;
  setCurrency: (val: string) => void;
  currencyLabel: string;
  timeZone: string;
  setTimeZone: (val: string) => void;
  showAddress: boolean;
  setShowAddress: (val: boolean) => void;
  streetAddress: string;
  setStreetAddress: (val: string) => void;
  city: string;
  setCity: (val: string) => void;
  zipCode: string;
  setZipCode: (val: string) => void;
  loading: boolean;
  error: string | null;
  activePicker: ActivePickerType;
  setActivePicker: (val: ActivePickerType) => void;
  handleSubmit: () => Promise<void>;
  isEditing: boolean;
}

export interface UseOrganizationSetupReturn {
  organizationName: string;
  setOrganizationName: (val: string) => void;
  industry: string;
  setIndustry: (val: string) => void;
  location: string;
  handleLocationChange: (val: string) => void;
  province: string;
  setProvince: (val: string) => void;
  provincesList: string[];
  currency: string;
  setCurrency: (val: string) => void;
  timeZone: string;
  setTimeZone: (val: string) => void;
  showAddress: boolean;
  setShowAddress: (val: boolean) => void;
  streetAddress: string;
  setStreetAddress: (val: string) => void;
  city: string;
  setCity: (val: string) => void;
  zipCode: string;
  setZipCode: (val: string) => void;
  loading: boolean;
  error: string | null;
  isAddingNewOrg: boolean;
  limitReached: boolean;
  handleSubmit: () => Promise<void>;
  handleBack: () => void;
}

export interface UseOrganizationSwitcherReturn {
  organization: OrganizationData | null;
  organizations: OrganizationData[];
  isSwitching: boolean;
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
  handleSelectOrg: (orgId: number) => Promise<void>;
  handleAddNewOrg: () => void;
}
