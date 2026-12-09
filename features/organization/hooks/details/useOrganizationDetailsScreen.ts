import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import useOrganization from '@/components/providers/OrganizationContext/useOrganization';
import { OrganizationData } from '@/features/organization/types/organization';

/** Route data and switching for one organization */
const useOrganizationDetailsScreen = () => {
  const router = useRouter();
  const { id, org } = useLocalSearchParams();
  const { organization, organizations, isSwitching, switchOrganization } = useOrganization();
  const [expandMoreInfo, setExpandMoreInfo] = useState(true);
  const [showEditForm, setShowEditForm] = useState(false);

  let parsed: OrganizationData | null = null;
  try {
    const raw = Array.isArray(org) ? org[0] : org;
    parsed = raw ? JSON.parse(raw) : null;
  } catch {
    parsed = null;
  }
  // Prefer the freshest copy from context.
  const routeId = Array.isArray(id) ? id[0] : id;
  const data =
    (parsed && organizations.find((o) => o.id === parsed!.id)) ||
    parsed ||
    organizations.find((o) => String(o.id) === routeId) ||
    null;

  return {
    router,
    id,
    organization,
    isSwitching,
    switchOrganization,
    expandMoreInfo,
    setExpandMoreInfo,
    showEditForm,
    setShowEditForm,
    data,
  };
};

export default useOrganizationDetailsScreen;
