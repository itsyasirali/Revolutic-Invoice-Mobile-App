import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import { DeviceEventEmitter } from 'react-native';
import { mutate as swrMutate } from 'swr';
import axios from '@/lib/api';
import { OrganizationData } from '@/features/organization/types/organization';
import showToast from '@/lib/utils/toast';
import getStoredToken from '@/lib/native/authToken/getStoredToken';
import setStoredActiveOrgId from '@/lib/native/activeOrg/setStoredActiveOrgId';
import clearStoredActiveOrgId from '@/lib/native/activeOrg/clearStoredActiveOrgId';
import OrganizationContext from './OrganizationContext';
import { state } from './shared';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';
import getErrorStatus from '@/lib/utils/errors/getErrorStatus';
import type { User } from '@/features/auth/types/hooks';

const OrganizationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [organization, setOrganization] = useState<OrganizationData | null>(state.cachedOrg);
  const [organizations, setOrganizations] = useState<OrganizationData[]>(state.cachedOrgs);
  const [loading, setLoading] = useState<boolean>(!state.hasFetchedOrgOnce && !state.cachedOrg);
  const [isSwitching, setIsSwitching] = useState<boolean>(false);

  const fetchOrganization = useCallback(async (): Promise<OrganizationData | null> => {
    try {
      const token = await getStoredToken();
      if (!token) {
        state.cachedOrg = null;
        state.cachedOrgs = [];
        state.hasFetchedOrgOnce = true;
        setOrganization(null);
        setOrganizations([]);
        await clearStoredActiveOrgId();
        return null;
      }

      if (!state.hasFetchedOrgOnce && !state.cachedOrg) setLoading(true);
      const res = await axios.get('/api/organizations');
      const org: OrganizationData | null = res.data?.organization ?? null;
      const orgs: OrganizationData[] = res.data?.organizations ?? (org ? [org] : []);

      state.cachedOrg = org;
      state.cachedOrgs = orgs;
      state.hasFetchedOrgOnce = true;

      if (org?.id) {
        await setStoredActiveOrgId(org.id);
      }

      setOrganization(org);
      setOrganizations(orgs);
      return org;
    } catch (err) {
      if (getErrorStatus(err) === 401) {
        state.cachedOrg = null;
        state.cachedOrgs = [];
        setOrganization(null);
        setOrganizations([]);
        await clearStoredActiveOrgId();
      }
      return state.cachedOrg;
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshOrganizations = useCallback(async () => {
    await fetchOrganization();
  }, [fetchOrganization]);

  const switchOrganization = useCallback(
    async (orgId: number): Promise<boolean> => {
      try {
        setIsSwitching(true);
        const res = await axios.post('/api/organizations/switch', {
          organizationId: orgId,
        });
        const switchedOrg: OrganizationData | undefined = res.data?.organization;
        if (switchedOrg) {
          state.cachedOrg = switchedOrg;
          setOrganization(switchedOrg);
          await setStoredActiveOrgId(switchedOrg.id);

          // Re-fetch full list to stay in sync
          await fetchOrganization();

          // Notify other hooks/components that org has changed
          DeviceEventEmitter.emit('org.changed', { orgId: switchedOrg.id });
          // Drop cached lists (invoices, payments...) from the previous organization
          await swrMutate(() => true, undefined, { revalidate: true });
          showToast('success', `Switched to ${switchedOrg.name}`);
          return true;
        }
        return false;
      } catch (err) {
        const msg = getErrorMessage(err, 'Failed to switch organization');
        showToast('error', msg);
        return false;
      } finally {
        setIsSwitching(false);
      }
    },
    [fetchOrganization]
  );

  // Initial fetch + listen for org change and auth events
  useEffect(() => {
    fetchOrganization();

    const subOrg = DeviceEventEmitter.addListener('org.refresh', () =>
      fetchOrganization()
    );
    const subAuth = DeviceEventEmitter.addListener(
      'auth.changed',
      (data?: { user?: User | null; org?: OrganizationData | null }) => {
        if (data?.org) {
          state.cachedOrg = data.org;
          state.cachedOrgs = [data.org];
          state.hasFetchedOrgOnce = true;
          setOrganization(data.org);
          setOrganizations([data.org]);
          if (data.org.id) {
            setStoredActiveOrgId(data.org.id);
          }
          // Silently sync full list in background without losing current active org
          fetchOrganization();
        } else {
          fetchOrganization();
        }
      }
    );
    return () => {
      subOrg.remove();
      subAuth.remove();
    };
  }, [fetchOrganization]);

  return (
    <OrganizationContext.Provider
      value={{
        organization,
        organizations,
        loading,
        isSwitching,
        hasOrganization: !!organization,
        fetchOrganization,
        switchOrganization,
        refreshOrganizations,
        setOrganization,
        setOrganizations,
      }}
    >
      {children}
    </OrganizationContext.Provider>
  );
};

export default OrganizationProvider;
