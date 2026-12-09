import { useCallback, useEffect } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { DeviceEventEmitter } from 'react-native';
import axios from '@/lib/api';
import clearStoredToken from '@/lib/native/authToken/clearStoredToken';
import updateCachedUser from '@/features/auth/hooks/session/useProfile/updateCachedUser';
import getCachedUser from '@/features/auth/hooks/session/useProfile/getCachedUser';
import useOrganization from '@/components/providers/OrganizationContext/useOrganization';
import updateCachedOrganization from '@/components/providers/OrganizationContext/updateCachedOrganization';
import showToast from '@/lib/utils/toast';
import setStoredActiveOrgId from '@/lib/native/activeOrg/setStoredActiveOrgId';
import maxOrganizationsPerUser from '@/features/organization/helpers/maxOrganizationsPerUser';
import useOrganizationFields from '@/features/organization/hooks/form/useOrganizationFields';
import type { UseOrganizationSetupReturn } from '@/features/organization/types/hooks';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';


const useOrganizationSetup = (): UseOrganizationSetupReturn => {
  const router = useRouter();
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  const { hasOrganization, organizations, refreshOrganizations, setOrganization } = useOrganization();

  const isAddingNewOrg = hasOrganization || mode === 'new';
  const limitReached = mode === 'new' && organizations.length >= maxOrganizationsPerUser;

  // If user already has an active organization and didn't explicitly request to add a new one, go to Home
  useEffect(() => {
    if (hasOrganization && mode !== 'new') {
      router.replace('/home');
    }
  }, [hasOrganization, mode, router]);

  const {
    organizationName,
    setOrganizationName,
    industry,
    setIndustry,
    location,
    handleLocationChange,
    province,
    setProvince,
    countryNames,
    states,
    cities,
    canSubmit,
    currency,
    setCurrency,
    timeZone,
    setTimeZone,
    showAddress,
    setShowAddress,
    streetAddress,
    setStreetAddress,
    city,
    setCity,
    zipCode,
    setZipCode,
    loading,
    setLoading,
    error,
    setError,
  } = useOrganizationFields();

  const handleSubmit = useCallback(async () => {
    if (!organizationName.trim()) {
      setError('Organization Name is required');
      return;
    }

    if (!canSubmit) {
      setError('Please complete all required fields');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const fullAddress = showAddress
        ? [streetAddress, city, province, location, zipCode]
            .filter(Boolean)
            .join(', ')
        : [city, province, location].filter(Boolean).join(', ');

      const response = await axios.post('/api/organizations', {
        name: organizationName.trim(),
        industry,
        currency,
        address: fullAddress || undefined,
        businessLocation: location,
        stateProvince: province || undefined,
        city,
        language: 'English',
        timeZone,
      });

      const savedOrg = response.data?.organization;
      if (savedOrg) {
        await setStoredActiveOrgId(savedOrg.id);
        updateCachedOrganization(savedOrg);
        setOrganization(savedOrg);
      }

      await refreshOrganizations();

      const currentUser = getCachedUser();
      // Emit refresh events so the root layout and profile re-check org state
      DeviceEventEmitter.emit('org.refresh');
      DeviceEventEmitter.emit('auth.changed', { user: currentUser, org: savedOrg });

      showToast(
        'success',
        isAddingNewOrg
          ? `Organization "${organizationName}" created!`
          : `${organizationName} setup complete!`
      );

      router.replace('/home');
    } catch (err) {
      setError(
        getErrorMessage(err, 'Failed to set up organization. Please try again.')
      );
    } finally {
      setLoading(false);
    }
  }, [
    canSubmit,
    organizationName,
    showAddress,
    streetAddress,
    city,
    province,
    location,
    zipCode,
    industry,
    currency,
    timeZone,
    isAddingNewOrg,
    setOrganization,
    refreshOrganizations,
    router,
    setError,
    setLoading,
  ]);

  const handleBack = useCallback(async () => {
    if (isAddingNewOrg) {
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/home');
      }
    } else {
      // First-time setup — logout
      await clearStoredToken();
      updateCachedUser(null);
      DeviceEventEmitter.emit('auth.changed');
      router.replace('/auth');
    }
  }, [isAddingNewOrg, router]);

  return {
    organizationName,
    setOrganizationName,
    industry,
    setIndustry,
    location,
    handleLocationChange,
    province,
    setProvince,
    countryNames,
    states,
    cities,
    currency,
    setCurrency,
    timeZone,
    setTimeZone,
    showAddress,
    setShowAddress,
    streetAddress,
    setStreetAddress,
    city,
    setCity,
    zipCode,
    setZipCode,
    loading,
    error,
    isAddingNewOrg,
    limitReached,
    handleSubmit,
    handleBack,
  };
};

export default useOrganizationSetup;
