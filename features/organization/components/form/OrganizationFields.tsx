import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import InputField from '@/components/ui/InputField';
import SearchableDropdown from '@/components/ui/SearchableDropdown';
import { INDUSTRIES, CURRENCIES, TIMEZONES } from '@/data/organizationSetupData';
import { colors } from '@/lib/colors';
import type { LocationList, OrganizationFieldsState } from '@/features/organization/types/hooks';

const toOptions = (list: string[]) => list.map((v) => ({ label: v, value: v }));

/** A state or city picker that stays disabled until the field before it is chosen. */
const LocationField: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  list: LocationList;
  waitingFor?: string;
}> = ({ label, value, onChange, list, waitingFor }) => {
  const noun = label.toLowerCase();

  // No list for this place: type it instead
  if (!waitingFor && !list.loading && !list.required) {
    return <InputField label={label} value={value} onChangeText={onChange} placeholder={`Enter ${noun} (optional)`} containerStyle="mb-0" />;
  }

  return (
    <SearchableDropdown
      label={`${label} *`}
      modalTitle={`Select ${label}`}
      placeholder={!waitingFor && list.loading ? 'Loading...' : `Select ${noun}`}
      searchPlaceholder={`Search ${noun}`}
      disabled={!!waitingFor || list.loading}
      value={value}
      options={toOptions(list.options)}
      onSelect={(o) => onChange(String(o.value))}
      containerStyle="mb-0"
    />
  );
};

/** The fields of the web organization form, in the same order. */
const OrganizationFields: React.FC<{ form: OrganizationFieldsState; autoFocus?: boolean }> = ({ form, autoFocus }) => (
  <View className="gap-5">
    <InputField
      label="Organization Name *"
      placeholder="Enter organization name"
      value={form.organizationName}
      onChangeText={form.setOrganizationName}
      autoCapitalize="words"
      autoFocus={autoFocus}
      containerStyle="mb-0"
    />

    <SearchableDropdown
      label="Industry *"
      modalTitle="Select Industry"
      placeholder="Select industry"
      value={form.industry}
      options={toOptions(INDUSTRIES)}
      onSelect={(o) => form.setIndustry(String(o.value))}
      containerStyle="mb-0"
    />

    <SearchableDropdown
      label="Organization Location *"
      modalTitle="Select Organization Location"
      placeholder="Select country"
      searchPlaceholder="Search country"
      value={form.location}
      options={toOptions(form.countryNames)}
      onSelect={(o) => form.handleLocationChange(String(o.value))}
      containerStyle="mb-0"
    />

    <LocationField
      label="State/Province"
      value={form.province}
      onChange={form.setProvince}
      list={form.states}
      waitingFor={form.location ? undefined : 'country'}
    />

    <LocationField
      label="City"
      value={form.city}
      onChange={form.setCity}
      list={form.cities}
      waitingFor={
        !form.location
          ? 'country'
          : form.states.loading || (form.states.required && !form.states.options.includes(form.province))
            ? 'state'
            : undefined
      }
    />

    <View>
      <TouchableOpacity onPress={() => form.setShowAddress(!form.showAddress)} className="flex-row items-center gap-1.5 py-1">
        <Ionicons name={form.showAddress ? 'chevron-up-circle-outline' : 'add-circle-outline'} size={18} color={colors.primary} />
        <Text className="text-primary text-sm font-semibold">
          {form.showAddress ? 'Hide Organization Address' : 'Add Organization Address'}
        </Text>
      </TouchableOpacity>

      {form.showAddress && (
        <View className="mt-3 p-4 rounded-md bg-white border border-slate-200 gap-3">
          <InputField
            label="Street Address"
            placeholder="Enter street address"
            value={form.streetAddress}
            onChangeText={form.setStreetAddress}
            containerStyle="mb-0"
          />
          <InputField
            label="Postal / Zip Code"
            placeholder="Enter postal / zip code"
            value={form.zipCode}
            onChangeText={form.setZipCode}
            containerStyle="mb-0"
          />
        </View>
      )}
    </View>

    <SearchableDropdown
      label="Currency *"
      modalTitle="Select Currency"
      placeholder="Select currency"
      value={form.currency}
      options={CURRENCIES}
      onSelect={(o) => form.setCurrency(String(o.value))}
      containerStyle="mb-0"
    />

    <SearchableDropdown
      label="Time Zone *"
      modalTitle="Select Time Zone"
      placeholder="Select time zone"
      value={form.timeZone}
      options={toOptions(TIMEZONES)}
      onSelect={(o) => form.setTimeZone(String(o.value))}
      containerStyle="mb-0"
    />
  </View>
);

export default OrganizationFields;
