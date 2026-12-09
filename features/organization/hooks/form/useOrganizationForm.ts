import { useState, useCallback } from 'react';
import { DeviceEventEmitter } from 'react-native';
import axios from '@/lib/api';
import useOrganization from '@/components/providers/OrganizationContext/useOrganization';
import updateCachedOrganization from '@/components/providers/OrganizationContext/updateCachedOrganization';
import setStoredActiveOrgId from '@/lib/native/activeOrg/setStoredActiveOrgId';
import getCachedUser from '@/features/auth/hooks/session/useProfile/getCachedUser';
import showToast from '@/lib/utils/toast';
import type { OrganizationData } from '@/features/organization/types/organization';
import useOrganizationFields from '@/features/organization/hooks/form/useOrganizationFields';
import type { UseOrganizationFormReturn } from '@/features/organization/types/hooks';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';


const useOrganizationForm = (
  onCancel?: () => void,
  onSuccess?: () => void,
  editing?: OrganizationData | null
): UseOrganizationFormReturn => {
  const { organization: activeOrg, setOrganization, refreshOrganizations } = useOrganization();
  const isEditing = !!editing?.id;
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
  } = useOrganizationFields(editing);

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

      if (isEditing && editing) {
        const res = await axios.put(`/api/organizations/${editing.id}`, {
          name: organizationName.trim(),
          industry,
          currency,
          address: fullAddress || undefined,
          businessLocation: location,
          stateProvince: province || undefined,
          city,
          ...(showAddress ? { streetAddress, zipCode } : {}),
          timeZone,
        });
        const updated = res.data?.organization;
        if (updated && activeOrg?.id === updated.id) {
          updateCachedOrganization(updated);
          setOrganization(updated);
        }
        await refreshOrganizations();
        DeviceEventEmitter.emit('org.refresh');
        showToast('success', 'Organization updated');
        if (onSuccess) onSuccess();
        else if (onCancel) onCancel();
        return;
      }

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
      DeviceEventEmitter.emit('org.refresh');
      DeviceEventEmitter.emit('auth.changed', { user: currentUser, org: savedOrg });

      showToast('success', `Organization "${organizationName}" created!`);

      if (onSuccess) {
        onSuccess();
      } else if (onCancel) {
        onCancel();
      }
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          isEditing ? 'Failed to update organization. Please try again.' : 'Failed to create organization. Please try again.',
        )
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
    isEditing,
    editing,
    activeOrg,
    setOrganization,
    refreshOrganizations,
    onSuccess,
    onCancel,
    setError,
    setLoading,
  ]);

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
    handleSubmit,
    isEditing,
  };
};

export default useOrganizationForm;
