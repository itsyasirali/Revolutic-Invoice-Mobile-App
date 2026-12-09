import KeyboardLift from '@/components/ui/KeyboardLift';
import React from 'react';
import { View, Text, Pressable, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import getStatusStyle from '@/features/invoices/helpers/invoiceStatus/getStatusStyle';
import InputField from '@/components/ui/InputField';
import StandardModal from '@/components/ui/StandardModal';
import ListPageHeader from '@/components/ui/ListPageHeader';
import OrganizationForm from '@/features/organization/components/form/OrganizationForm';
import OrganizationContactForm from '@/features/organization/components/form/OrganizationContactForm';
import maxOrganizationsPerUser from '@/features/organization/helpers/maxOrganizationsPerUser';
import { colors as palette } from '@/lib/colors';
import useOrganizationListScreen from '@/features/organization/hooks/list/useOrganizationListScreen';

const OrganizationList = () => {
  const { router, organization, organizations, loading, searchQuery, setSearchQuery, refreshing, showAddForm, showContactForm, setShowContactForm, editingOrganization, setEditingOrganization, displayOrganizations, handleRefresh, handleOpen, handleAdd, closeOrganizationForm, handleDelete } = useOrganizationListScreen();

  return (
    <View className="flex-1 bg-background">
      <ListPageHeader
        title="Organizations"
        onAddPress={handleAdd}
        addLabel={organizations.length >= maxOrganizationsPerUser ? 'Request More' : 'New Organization'}
        onBackPress={() => (router.canGoBack() ? router.back() : router.replace('/settings'))}
      />

      {/* Search Bar */}
      <View className="px-4 py-3 bg-background">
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

      <View className="flex-1 bg-background">
        {loading && displayOrganizations.length === 0 ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color={palette.primary} />
          </View>
        ) : (
          <KeyboardLift>
            <FlatList
              keyboardShouldPersistTaps="handled"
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
