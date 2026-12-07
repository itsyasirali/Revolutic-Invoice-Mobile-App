import { useCallback } from 'react';
import axios from '@/lib/api';
import useOrganization from '@/components/providers/OrganizationContext/useOrganization';
import showToast from '@/lib/utils/toast';
import type { OrganizationData } from '@/features/organization/types/organization';

const useDeleteOrganization = () => {
  const { refreshOrganizations } = useOrganization();

  return useCallback(
    async (organization: OrganizationData) => {
      try {
        await axios.delete(`/api/organizations/${organization.id}`);
        await refreshOrganizations();
        showToast('success', `"${organization.name}" deleted successfully`);
      } catch {
        showToast('error', 'Failed to delete organization');
      }
    },
    [refreshOrganizations]
  );
};

export default useDeleteOrganization;
