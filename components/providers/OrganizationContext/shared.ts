import { OrganizationData } from '@/features/organization/types/organization';

export const state: { cachedOrg: OrganizationData | null; cachedOrgs: OrganizationData[]; hasFetchedOrgOnce: boolean } = { cachedOrg: null, cachedOrgs: [], hasFetchedOrgOnce: false };
