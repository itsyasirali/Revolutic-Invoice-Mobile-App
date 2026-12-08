import useSelection from '@/hooks/common/ui/useSelection';
import SelectionBar from '@/components/records/SelectionBar';
import { selectable } from '@/components/records/Selectable';
import axios from '@/lib/api';
import React from 'react';
import getStatusStyle from '@/features/invoices/helpers/invoiceStatus/getStatusStyle';
import { View, Text, Pressable, ScrollView, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import CustomerForm from '@/features/customers/components/form/CustomerForm';
import useCustomerList from '@/features/customers/hooks/list/useCustomerList/useCustomerList';
import InputField from '@/components/ui/InputField';
import StandardModal from '@/components/ui/StandardModal';
import useCustomerListMenu from '@/hooks/common/ui/listMenus/useCustomerListMenu';
import ListPageHeader from '@/components/ui/ListPageHeader';
import { colors as palette } from '@/lib/colors';

const CustomerList = () => {
  const {
    loading,
    refreshing,
    filter,
    setFilter,
    showAddForm,
    searchQuery,
    setSearchQuery,
    displayCustomers: unsorted,
    filterTabs,
    refetch,
    handleCustomerPress,
    handleCancelAdd,
    handleOpenAdd,
    handleSaveSuccess,
  } = useCustomerList();
  const { rows: displayCustomers, menu } = useCustomerListMenu(unsorted, refetch);
  const selection = useSelection();


  return (
    <View className="flex-1 bg-slate-100">
      <ListPageHeader title="Customers" onAddPress={handleOpenAdd} menu={menu} />
      <SelectionBar selection={selection} onDone={refetch} actions={[{ label: 'Mark Active', run: (ids) => axios.put('/api/customers/batch-update', { customers: ids, status: 'active' }) }, { label: 'Mark Inactive', run: (ids) => axios.put('/api/customers/batch-update', { customers: ids, status: 'inactive' }) }, { label: 'Delete', danger: true, run: (ids) => axios.delete('/api/customers/batch-delete', { data: { customers: ids } }) }]} />


      {/* Search Bar */}
      <View className="px-4 py-3 bg-slate-100">
        <InputField
          label=""
          placeholder="Search customers..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          containerStyle="mb-0"
          inputStyle="bg-slate-50"
          leftIcon={<Ionicons name="search" size={20} color={palette.icon} />}
        />
      </View>

      {/* Filter Tabs */}
      <View className="bg-slate-100 border-b border-gray-100 w-full">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
        >
          {filterTabs.map((tab) => {
            const isActive = filter === tab.key;

            return (
              <Pressable
                key={tab.key}
                onPress={() => setFilter(tab.key as any)}
                className={`px-5 py-2.5 mr-2 rounded-md border ${isActive
                  ? "bg-primary border-primary"
                  : "bg-white border-slate-200"
                  }`}
              >
                <Text
                  className={`font-semibold ${isActive ? 'text-white' : 'text-slate-600'}`}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <View className="flex-1 bg-slate-100">
        {loading && displayCustomers.length === 0 ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color={palette.primary} />
          </View>
        ) : (
          <FlatList
            data={displayCustomers}
            keyExtractor={(item, index) => item.id || index.toString()}
            contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={refetch}
                tintColor={palette.primary}
                colors={[palette.primary]}
              />
            }
            ListEmptyComponent={
              <View className="py-8 items-center">
                <MaterialIcons name="people-outline" size={48} color={palette.icon} />
                <Text className="text-center text-lg mt-2 text-muted">
                  No {filter === 'all' ? '' : filter} customers found
                </Text>
              </View>
            }
            renderItem={selectable(selection, ({ item }) => (
              <Pressable
                onPress={() => handleCustomerPress(item)}
                className="bg-white rounded-md mb-4 p-5 shadow-sm elevation-2"
              >
                <View className="flex-row items-center justify-between mb-3">
                  <View className="flex-row items-center flex-1">
                    <View className="w-12 h-12 items-center justify-center rounded-full mr-3 bg-primary/10">
                      <Text className="text-2xl font-extrabold text-primary">
                        {item.customerName?.[0]?.toUpperCase()}
                      </Text>
                    </View>

                    <View className="flex-1">
                      <Text className="text-xl font-bold mb-1 text-ink">
                        {item.customerName || item.companyName}
                      </Text>
                    </View>
                  </View>

                  {/* Status Badge */}
                  <View
                    className={`px-3 py-1 rounded-full border ${getStatusStyle(item.status || 'Active').bg} ${getStatusStyle(item.status || 'Active').border}`}
                  >
                    <Text className={`text-xs font-bold ${getStatusStyle(item.status || 'Active').text}`}>
                      {item.status || 'Active'}
                    </Text>
                  </View>
                </View>

                {/* Divider */}
                <View className="mt-4 pt-4 flex-row justify-between border-t border-slate-100">
                  <View>
                    <Text className="text-sm font-bold text-icon">
                      Received
                    </Text>
                    <Text className="text-lg font-bold text-ink">
                      {item.currency} {item.unusedCredits || 0}
                    </Text>
                  </View>

                  <View>
                    <Text className="text-sm font-bold text-icon">
                      Remaining
                    </Text>
                    <Text className="text-lg font-bold text-ink">
                      {item.currency} {item.receivables || 0}
                    </Text>
                  </View>
                </View>
              </Pressable>
            ))}
          />
        )}
      </View>

      <StandardModal
        visible={showAddForm}
        onClose={handleCancelAdd}
      >
        <CustomerForm
          customer={null}
          onCancel={handleCancelAdd}
          onSaveSuccess={handleSaveSuccess}
        />

      </StandardModal>
    </View>
  );
};

export default CustomerList;
