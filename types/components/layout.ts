import type { Ionicons, MaterialIcons } from '@expo/vector-icons';
import type { OrganizationData } from '@/features/organization/types/organization';
import type React from 'react';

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
