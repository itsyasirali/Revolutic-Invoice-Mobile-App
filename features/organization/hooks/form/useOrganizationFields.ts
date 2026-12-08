import { useState, useCallback } from 'react';
import type { OrganizationData } from '@/features/organization/types/organization';
import {
  INDUSTRIES,
  LOCATIONS,
  TIMEZONES,
  getTimezoneForCountry,
  getCurrencyForCountry,
} from '@/data/organizationSetupData';
import useLocationOptions from '@/features/organization/hooks/form/useLocationOptions';

// For countries without a time zone of their own in the list
const FALLBACK_TIMEZONE = TIMEZONES.find((t) => t.includes('Europe/London')) || TIMEZONES[0];

/** Field state shared by the organization setup and add/edit forms. */
const useOrganizationFields = (editing?: OrganizationData | null) => {
  const initialLocation = editing?.businessLocation || LOCATIONS[0];

  const [organizationName, setOrganizationName] = useState(editing?.name || '');
  const [industry, setIndustry] = useState(editing?.industry || INDUSTRIES[0]);
  const [location, setLocation] = useState(initialLocation);
  const [province, setProvinceValue] = useState(editing?.stateProvince || '');
  const [currency, setCurrency] = useState<string>(() =>
    editing?.currency || getCurrencyForCountry(initialLocation)
  );
  const [timeZone, setTimeZone] = useState<string>(() =>
    editing?.timeZone || getTimezoneForCountry(initialLocation)
  );

  const [showAddress, setShowAddress] = useState(!!(editing?.streetAddress || editing?.zipCode));
  const [streetAddress, setStreetAddress] = useState(editing?.streetAddress || '');
  const [city, setCity] = useState(editing?.city || '');
  const [zipCode, setZipCode] = useState(editing?.zipCode || '');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { countryNames, states, cities } = useLocationOptions(location, province);

  const setProvince = useCallback((value: string) => {
    setProvinceValue(value);
    setCity('');
  }, []);

  const handleLocationChange = useCallback((newLocation: string) => {
    setLocation(newLocation);
    const known = LOCATIONS.includes(newLocation);
    setCurrency(known ? getCurrencyForCountry(newLocation) : 'USD');
    setTimeZone(known ? getTimezoneForCountry(newLocation) : FALLBACK_TIMEZONE);
    // The state and city of the previous country no longer apply
    setProvinceValue('');
    setCity('');
  }, []);

  // A listed state or city has to be picked; where there is no list it is optional
  const stateDone = !states.loading && (!states.required || states.options.includes(province));
  const cityDone = !cities.loading && (!cities.required || cities.options.includes(city));
  const canSubmit = Boolean(location && stateDone && cityDone);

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
  };
};

export default useOrganizationFields;
