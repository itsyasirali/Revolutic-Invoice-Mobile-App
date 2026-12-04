import { OrganizationData } from '@/features/organization/types/organization';
import { state } from './shared';

const updateCachedOrganization = (
  org: OrganizationData | null,
  orgs: OrganizationData[] = []
) => {
  state.cachedOrg = org;
  if (orgs.length > 0) {
    state.cachedOrgs = orgs;
  } else if (org) {
    state.cachedOrgs = [org];
  }
  if (org) {
    state.hasFetchedOrgOnce = true;
  }
};

export default updateCachedOrganization;
