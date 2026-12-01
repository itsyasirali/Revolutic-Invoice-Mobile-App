import { useState, useCallback } from 'react';
import type { OrganizationData } from '@/types/organization';
import {
  INDUSTRIES,
  LOCATIONS,
  getStatesForCountry,
  getTimezoneForCountry,
  getCurrencyForCountry,
} from '@/data/organizationSetupData';

/** Field state shared by the organization setup and add/edit forms. */
export const useOrganizationFields = (editing?: OrganizationData | null) => {
  const initialLocation = editing?.businessLocation || LOCATIONS[0];

  // ── Form State ───────────────────────────────────────────────────────────────
  const [organizationName, setOrganizationName] = useState(editing?.name || '');
  const [industry, setIndustry] = useState(editing?.industry || INDUSTRIES[0]);
  const [location, setLocation] = useState(initialLocation);
  const [provincesList, setProvincesList] = useState<string[]>(() =>
    getStatesForCountry(initialLocation)
  );
  const [province, setProvince] = useState<string>(() => {
    if (editing?.stateProvince) return editing.stateProvince;
    const states = getStatesForCountry(initialLocation);
    return states[0] || '';
  });
  const [currency, setCurrency] = useState<string>(() =>
    editing?.currency || getCurrencyForCountry(initialLocation)
  );
  const [timeZone, setTimeZone] = useState<string>(() =>
    editing?.timeZone || getTimezoneForCountry(initialLocation)
  );

  // ── Address Fields ───────────────────────────────────────────────────────────
  const [showAddress, setShowAddress] = useState(!!(editing?.streetAddress || editing?.city || editing?.zipCode));
  const [streetAddress, setStreetAddress] = useState(editing?.streetAddress || '');
  const [city, setCity] = useState(editing?.city || '');
  const [zipCode, setZipCode] = useState(editing?.zipCode || '');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ── Location Change Handler ──────────────────────────────────────────────────
  const handleLocationChange = useCallback((newLocation: string) => {
    setLocation(newLocation);

    const autoCurrency = getCurrencyForCountry(newLocation);
    if (autoCurrency) setCurrency(autoCurrency);

    const newStates = getStatesForCountry(newLocation);
    setProvincesList(newStates);
    setProvince(newStates[0] || '');

    const autoTimezone = getTimezoneForCountry(newLocation);
    if (autoTimezone) setTimeZone(autoTimezone);
  }, []);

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
  };
};
