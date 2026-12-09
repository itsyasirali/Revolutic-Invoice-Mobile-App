import { useState, useEffect } from 'react';
import { DeviceEventEmitter } from 'react-native';
import axios from '@/lib/api';
import getStoredToken from '@/lib/native/authToken/getStoredToken';
import updateCachedOrganization from '@/components/providers/OrganizationContext/updateCachedOrganization';
import setStoredActiveOrgId from '@/lib/native/activeOrg/setStoredActiveOrgId';
import type { User, UseProfileReturn } from '@/features/auth/types/hooks';
import updateCachedUser from './updateCachedUser';
import { state } from './shared';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';
import getErrorStatus from '@/lib/utils/errors/getErrorStatus';

const PROFILE_FRESH_MS = 30_000;

const useProfile = (): UseProfileReturn => {
    const [user, setUser] = useState<User | null>(state.cachedUser);
    const [loading, setLoading] = useState<boolean>(!state.hasFetchedProfileOnce && state.cachedUser === null);
    const [error, setError] = useState<string | null>(null);

    const fetchProfile = async (opts?: { silent?: boolean }) => {
        try {
            if (!opts?.silent && state.cachedUser === null && !state.hasFetchedProfileOnce) {
                setLoading(true);
            }
            setError(null);

            // No saved session: signed out, no request needed
            if (!(await getStoredToken())) {
                state.cachedUser = null;
                state.hasFetchedProfileOnce = true;
                setUser(null);
                return;
            }

            // Every screen mounts this hook; share one request between them.
            state.inflightProfile = state.inflightProfile ?? axios.get('/api/auth/me').finally(() => {
                state.inflightProfile = null;
            });
            const response = await state.inflightProfile;
            state.lastProfileFetchAt = Date.now();

            if (response.data?.user) {
                const userData = response.data.user;
                state.cachedUser = userData;
                state.hasFetchedProfileOnce = true;
                setUser(userData);

                if (userData.organization) {
                    updateCachedOrganization(userData.organization);
                    if (userData.organization.id) {
                        await setStoredActiveOrgId(userData.organization.id);
                    }
                }
            } else {
                state.cachedUser = null;
                setUser(null);
            }
        } catch (err) {
            if (getErrorStatus(err) === 401) {
                state.cachedUser = null;
                state.hasFetchedProfileOnce = false;
                setUser(null);
            } else {
                setError(getErrorMessage(err, 'Failed to fetch user profile'));
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // Reuse the cached profile while it is fresh instead of re-requesting it.
        const fresh = state.cachedUser !== null && Date.now() - state.lastProfileFetchAt < PROFILE_FRESH_MS;
        if (!fresh) fetchProfile({ silent: state.hasFetchedProfileOnce && state.cachedUser !== null });

        // Silent listener for auth changes
        const subscription = DeviceEventEmitter.addListener(
            'auth.changed',
            (data?: { user?: User | null }) => {
                if (data?.user) {
                    updateCachedUser(data.user);
                    setUser(data.user);
                }
                fetchProfile({ silent: true });
            }
        );

        return () => {
            subscription.remove();
        };
    }, []);

    return {
        user,
        loading,
        error,
        refetch: fetchProfile,
    };
};

export default useProfile;
