import updateCachedOrganization from '@/components/providers/OrganizationContext/updateCachedOrganization';
import setStoredActiveOrgId from '@/lib/native/activeOrg/setStoredActiveOrgId';
import type { User, UseProfileReturn } from '@/features/auth/types/hooks';
import { state } from './shared';

const updateCachedUser = (user: User | null) => {
    state.cachedUser = user;
    if (user) {
        state.hasFetchedProfileOnce = true;
        if (user.organization) {
            updateCachedOrganization(user.organization);
            if (user.organization.id) {
                setStoredActiveOrgId(user.organization.id);
            }
        }
    } else {
        state.hasFetchedProfileOnce = false;
    }
};

export default updateCachedUser;
