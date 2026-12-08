import useSWR from 'swr';
import axios from '@/lib/api';
import { LOCATIONS } from '@/data/organizationSetupData';
import type { LocationList } from '@/features/organization/types/hooks';

const OPTIONS = { revalidateOnFocus: false, revalidateIfStale: false };

type Locations = { countries?: { name: string; code: string }[]; states?: string[]; cities?: string[] };

const fetcher = async (url: string) => (await axios.get<Locations>(url)).data;

/** All countries, the states of the chosen one, then the cities of the chosen state (same as web). */
const useLocationOptions = (countryName: string, stateName: string) => {
  const all = useSWR('/api/locations', fetcher, OPTIONS);
  const remote = all.data?.countries ?? [];
  const countryNames = Array.from(new Set([...remote.map((c) => c.name), ...LOCATIONS])).sort((a, b) => a.localeCompare(b));
  const code = remote.find((c) => c.name === countryName)?.code;

  const states = useSWR(code ? `/api/locations?country=${code}` : null, fetcher, OPTIONS);
  const stateList = states.data?.states ?? [];

  const cities = useSWR(
    code && stateList.includes(stateName) ? `/api/locations?country=${code}&state=${encodeURIComponent(stateName)}` : null,
    fetcher,
    OPTIONS,
  );

  const toList = (options: string[], request: typeof states): LocationList => ({
    options,
    loading: request.isLoading,
    required: options.length > 0,
  });

  return {
    countryNames,
    states: toList(stateList, states),
    cities: toList(cities.data?.cities ?? [], cities),
  };
};

export default useLocationOptions;
