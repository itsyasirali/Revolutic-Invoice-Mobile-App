import { useState, useCallback } from 'react';
import { DeviceEventEmitter } from 'react-native';
import axios from '@/services/api';
import { useOrganization, updateCachedOrganization } from '@/context/OrganizationContext';
import { setStoredActiveOrgId } from '@/utils/activeOrg';
import { getCachedUser } from '@/hooks/auth/useProfile';
import { showToast } from '@/utils/toast';
import type { OrganizationData } from '@/types/organization';
import { CURRENCIES } from '@/data/organizationSetupData';
import { useOrganizationFields } from './useOrganizationFields';

export type ActivePickerType =
  | 'industry'
  | 'location'
  | 'province'
  | 'currency'
  | 'timezone'
  | null;

export interface UseOrganizationFormReturn {
  organizationName: string;
  setOrganizationName: (val: string) => void;
  industry: string;
  setIndustry: (val: string) => void;
  location: string;
  handleLocationChange: (val: string) => void;
  province: string;
  setProvince: (val: string) => void;
  provincesList: string[];
  currency: string;
  setCurrency: (val: string) => void;
  currencyLabel: string;
  timeZone: string;
  setTimeZone: (val: string) => void;
  showAddress: boolean;
  setShowAddress: (val: boolean) => void;
  streetAddress: string;
  setStreetAddress: (val: string) => void;
  city: string;
  setCity: (val: string) => void;
  zipCode: string;
  setZipCode: (val: string) => void;
  loading: boolean;
  error: string | null;
  activePicker: ActivePickerType;
  setActivePicker: (val: ActivePickerType) => void;
  handleSubmit: () => Promise<void>;
  isEditing: boolean;
}

export const useOrganizationForm = (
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
    provincesList,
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

  // ── Picker Modal State ───────────────────────────────────────────────────────
  const [activePicker, setActivePicker] = useState<ActivePickerType>(null);

  const currencyLabel =
    CURRENCIES.find((c) => c.value === currency)?.label || currency;

  // ── Submit Handler ───────────────────────────────────────────────────────────
  const handleSubmit = useCallback(async () => {
    if (!organizationName.trim()) {
      setError('Organization Name is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const fullAddress = showAddress
        ? [streetAddress, city, province, location, zipCode]
            .filter(Boolean)
            .join(', ')
        : location;

      if (isEditing && editing) {
        const res = await axios.put(`/api/organizations/${editing.id}`, {
          name: organizationName.trim(),
          industry,
          currency,
          address: fullAddress || undefined,
          businessLocation: location,
          stateProvince: province || undefined,
          streetAddress: showAddress ? streetAddress : '',
          city: showAddress ? city : '',
          zipCode: showAddress ? zipCode : '',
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
    } catch (err: any) {
      setError(
        err?.response?.data?.message || isEditing ? 'Failed to update organization. Please try again.' : 'Failed to create organization. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }, [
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
    provincesList,
    currency,
    setCurrency,
    currencyLabel,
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
    activePicker,
    setActivePicker,
    handleSubmit,
    isEditing,
  };
};

export default useOrganizationForm;
