import KeyboardLift from '@/components/ui/KeyboardLift';
import React, { useMemo, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import useOrganization from '@/components/providers/OrganizationContext/useOrganization';
import getStatusStyle from '@/features/invoices/helpers/invoiceStatus/getStatusStyle';
import InputField from '@/components/ui/InputField';
import StandardModal from '@/components/ui/StandardModal';
import ListPageHeader from '@/components/ui/ListPageHeader';
import OrganizationForm from '@/features/organization/components/form/OrganizationForm';
import OrganizationContactForm from '@/features/organization/components/form/OrganizationContactForm';
import maxOrganizationsPerUser from '@/features/organization/helpers/maxOrganizationsPerUser';
import useDeleteOrganization from '@/features/organization/hooks/list/useDeleteOrganization';
import { OrganizationData } from '@/features/organization/types/organization';
import { colors as palette } from '@/lib/colors';
import confirmDelete from '@/lib/utils/confirmDelete';

const OrganizationList = () => {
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
      [o.name, o.industry, o.businessLocation, o.currency].some((v) => (v || '').toLowerCase().includes(q))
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
      pathname: '/organization/[id]' as any,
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

  return (
    <View className="flex-1 bg-white">
      <ListPageHeader
        title="Organizations"
        onAddPress={handleAdd}
        addLabel={organizations.length >= maxOrganizationsPerUser ? 'Request More' : 'New Organization'}
        onBackPress={() => (router.canGoBack() ? router.back() : router.replace('/settings' as any))}
      />

      {/* Search Bar */}
      <View className="px-4 py-3 bg-white">
        <InputField
          label=""
          placeholder="Search organizations..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          containerStyle="mb-0"
          inputStyle="bg-slate-50"
          leftIcon={<Ionicons name="search" size={20} color={palette.icon} />}
        />
      </View>

      <View className="flex-1 bg-white">
        {loading && displayOrganizations.length === 0 ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color={palette.primary} />
          </View>
        ) : (
          <KeyboardLift>
            <FlatList
              keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag"
              data={displayOrganizations}
              keyExtractor={(item) => String(item.id)}
              contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={palette.primary} colors={[palette.primary]} />
              }
              ListEmptyComponent={
                <View className="py-8 items-center">
                  <MaterialIcons name="business" size={48} color={palette.icon} />
                  <Text className="text-center text-lg mt-2 text-muted">No organizations found</Text>
                </View>
              }
              renderItem={({ item }) => {
                const isCurrent = item.id === organization?.id;
                const badge = getStatusStyle(isCurrent ? 'Active' : 'Inactive');
                return (
                  <View className="bg-white rounded-md mb-4 shadow-sm elevation-2 overflow-hidden border border-slate-200">
                    <Pressable onPress={() => handleOpen(item)} className="p-5">
                      <View className="flex-row items-center justify-between mb-3">
                        <View className="flex-row items-center flex-1">
                          <View className="w-12 h-12 items-center justify-center rounded-full mr-3 bg-primary/10">
                            <Text className="text-2xl font-extrabold text-primary">
                              {item.name?.[0]?.toUpperCase()}
                            </Text>
                          </View>
                          <View className="flex-1">
                            <Text className="text-xl font-bold mb-1 text-ink" numberOfLines={1}>
                              {item.name}
                            </Text>
                          </View>
                        </View>

                        {isCurrent && (
                          <View className={`px-3 py-1 rounded-full border ${badge.bg} ${badge.border}`}>
                            <Text className={`text-xs font-bold ${badge.text}`}>Selected</Text>
                          </View>
                        )}
                      </View>

                      <View className="mt-4 pt-4 flex-row justify-between border-t border-slate-100">
                        <View className="flex-1 pr-2">
                          <Text className="text-sm font-bold text-icon">Industry</Text>
                          <Text className="text-lg font-bold text-ink" numberOfLines={1}>
                            {item.industry || '—'}
                          </Text>
                        </View>
                        <View>
                          <Text className="text-sm font-bold text-icon">Currency</Text>
                          <Text className="text-lg font-bold text-ink">{item.currency || '—'}</Text>
                        </View>
                      </View>
                    </Pressable>

                    <View className="flex-row justify-end gap-5 px-5 pb-4">
                      <Pressable
                        onPress={() => setEditingOrganization(item)}
                        className="flex-row items-center gap-1.5"
                        accessibilityRole="button"
                        accessibilityLabel={`Edit ${item.name}`}
                      >
                        <MaterialIcons name="edit" size={17} color={palette.primary} />
                        <Text className="text-primary text-sm font-semibold">Edit</Text>
                      </Pressable>
                      <Pressable
                        onPress={() => handleDelete(item)}
                        disabled={isCurrent}
                        className="flex-row items-center gap-1.5"
                        accessibilityRole="button"
                        accessibilityLabel={`Delete ${item.name}`}
                        accessibilityState={{ disabled: isCurrent }}
                      >
                        <MaterialIcons name="delete-outline" size={18} color={isCurrent ? palette.icon : palette.danger} />
                        <Text className={`text-sm font-semibold ${isCurrent ? 'text-icon' : 'text-danger'}`}>
                          Delete
                        </Text>
                      </Pressable>
                    </View>
                  </View>
                );
              }}
            />
          </KeyboardLift>
        )}
      </View>

      <StandardModal visible={showAddForm || !!editingOrganization} onClose={closeOrganizationForm}>
        <OrganizationForm
          organization={editingOrganization}
          onCancel={closeOrganizationForm}
          onSuccess={closeOrganizationForm}
        />
      </StandardModal>

      <StandardModal visible={showContactForm} onClose={() => setShowContactForm(false)}>
        <OrganizationContactForm onBack={() => setShowContactForm(false)} />
      </StandardModal>
    </View>
  );
};

export default OrganizationList;
