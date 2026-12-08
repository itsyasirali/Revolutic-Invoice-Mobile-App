import type { OrganizationData } from '@/features/organization/types/organization';

export interface LocationList {
  options: string[];
  loading: boolean;
  required: boolean;
}

/** What the shared organization fields read and change. */
export interface OrganizationFieldsState {
  organizationName: string;
  setOrganizationName: (val: string) => void;
  industry: string;
  setIndustry: (val: string) => void;
  location: string;
  handleLocationChange: (val: string) => void;
  countryNames: string[];
  province: string;
  setProvince: (val: string) => void;
  states: LocationList;
  city: string;
  setCity: (val: string) => void;
  cities: LocationList;
  currency: string;
  setCurrency: (val: string) => void;
  timeZone: string;
  setTimeZone: (val: string) => void;
  showAddress: boolean;
  setShowAddress: (val: boolean) => void;
  streetAddress: string;
  setStreetAddress: (val: string) => void;
  zipCode: string;
  setZipCode: (val: string) => void;
}

export interface UseOrganizationFormReturn extends OrganizationFieldsState {
  loading: boolean;
  error: string | null;
  handleSubmit: () => Promise<void>;
  isEditing: boolean;
}

export interface UseOrganizationSetupReturn extends OrganizationFieldsState {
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
