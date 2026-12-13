import { DeviceEventEmitter } from 'react-native';
import setStoredToken from '@/lib/native/authToken/setStoredToken';
import setStoredActiveOrgId from '@/lib/native/activeOrg/setStoredActiveOrgId';
import updateCachedOrganization from '@/components/providers/OrganizationContext/updateCachedOrganization';
import updateCachedUser from '@/features/auth/hooks/session/useProfile/updateCachedUser';
import type { User } from '@/features/auth/types/hooks';

/** Stores the session and moves the app to the signed-in state */
const completeLogin = async (data: { user: User; token?: string }) => {
  const userData = data.user;
  const orgData = userData.organization || null;

  if (!data.token) {
    throw new Error('The API did not return a mobile session token. Please try again.');
  }
  await setStoredToken(data.token);
  if (orgData?.id) await setStoredActiveOrgId(orgData.id);

  updateCachedUser(userData);
  updateCachedOrganization(orgData, orgData ? [orgData] : []);

  DeviceEventEmitter.emit('auth.changed', { user: userData, org: orgData });
};

export default completeLogin;
