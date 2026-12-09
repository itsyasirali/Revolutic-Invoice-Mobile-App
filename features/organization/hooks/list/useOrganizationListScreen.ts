import { useMemo, useState } from 'react';
import { useRouter } from 'expo-router';
import useOrganization from '@/components/providers/OrganizationContext/useOrganization';
import maxOrganizationsPerUser from '@/features/organization/helpers/maxOrganizationsPerUser';
import useDeleteOrganization from '@/features/organization/hooks/list/useDeleteOrganization';
import { OrganizationData } from '@/features/organization/types/organization';
import confirmDelete from '@/lib/utils/confirmDelete';

/** State, filtering and actions for the organization list */
const useOrganizationListScreen = () => {
  const router = useRouter();
  const { organization, organizations, loading, refreshOrganizations } = useOrganization();
  const deleteOrganization = useDeleteOrganization();
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [editingOrganization, setEditingOrganization] = useState<OrganizationData | null>(null);

  const displayOrganizations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return organizations;
    return organizations.filter((o) =>
      [o.name, o.industry, o.businessLocation, o.currency].some((v) => (v || '').toLowerCase().includes(q)),
    );
  }, [organizations, searchQuery]);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refreshOrganizations();
    } finally {
      setRefreshing(false);
    }
  };

  const handleOpen = (org: OrganizationData) => {
    router.push({
      pathname: '/organization/[id]',
      params: { id: String(org.id), org: JSON.stringify(org) },
    });
  };

  const handleAdd = () => {
    if (organizations.length >= maxOrganizationsPerUser) {
      setShowContactForm(true);
      return;
    }
    setShowAddForm(true);
  };

  const closeOrganizationForm = () => {
    setShowAddForm(false);
    setEditingOrganization(null);
  };

  const handleDelete = (org: OrganizationData) => {
    if (org.id === organization?.id) return;

    confirmDelete({
      title: 'Delete Organization',
      message: `Are you sure you want to delete "${org.name}"? This action cannot be undone.`,
      onConfirm: () => deleteOrganization(org),
    });
  };

  return {
    router,
    organization,
    organizations,
    loading,
    searchQuery,
    setSearchQuery,
    refreshing,
    showAddForm,
    showContactForm,
    setShowContactForm,
    editingOrganization,
    setEditingOrganization,
    displayOrganizations,
    handleRefresh,
    handleOpen,
    handleAdd,
    closeOrganizationForm,
    handleDelete,
  };
};

export default useOrganizationListScreen;
