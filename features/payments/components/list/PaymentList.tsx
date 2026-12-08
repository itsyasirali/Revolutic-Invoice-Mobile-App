import useSelection from '@/hooks/common/ui/useSelection';
import SelectionBar from '@/components/records/SelectionBar';
import { selectable } from '@/components/records/Selectable';
import deleteEach from '@/lib/utils/deleteEach';
import React from 'react';
import { View, Text, Pressable, ScrollView, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import usePaymentList from '@/features/payments/hooks/list/usePaymentList/usePaymentList';
import { Ionicons } from '@expo/vector-icons';
import PaymentForm from '@/features/payments/components/form/PaymentForm';
import StandardModal from '@/components/ui/StandardModal';
import InputField from '@/components/ui/InputField';
import usePaymentListMenu from '@/hooks/common/ui/listMenus/usePaymentListMenu';
import ListPageHeader from '@/components/ui/ListPageHeader';
import { colors as palette } from '@/lib/colors';

const PaymentList = () => {
  const {
    payments: unsorted,
    loading,
    refreshing,
    filter,
    setFilter,
    refreshPayments,
    searchQuery,
    setSearchQuery,
    showAddForm,
    showEditForm,
    editingPayment,
    formLoading,
    handleSaveSuccess,
    filterTabs,
    getStatusStyle,
    getCustomerName,
    handleOpenAdd,
    handleCloseAdd,
    handleCloseEdit,
    handlePaymentPress,
  } = usePaymentList();
  const { rows: payments, menu } = usePaymentListMenu(unsorted, refreshPayments);
  const selection = useSelection();


  return (
    <View className="flex-1 bg-slate-100">
      <ListPageHeader title="Payments" onAddPress={handleOpenAdd} menu={menu} />
      <SelectionBar selection={selection} onDone={refreshPayments} actions={[{ label: 'Delete', danger: true, run: (ids) => deleteEach('/api/payments', ids) }]} />

      {/* Search Bar */}
      <View className="px-4 py-3 bg-slate-100">
        <InputField
          label=""
          placeholder="Search payments..."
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
            const isActive = filter.toLowerCase() === tab.key.toLowerCase();
            return (
              <Pressable
                key={tab.key}
                onPress={() => setFilter(tab.key.toLowerCase() as any)}
                className={`px-5 py-2.5 mr-2 rounded-md border ${isActive
                  ? "bg-primary border-primary"
                  : "bg-white border-slate-200"
                  }`}
              >
                <Text className={`font-semibold ${isActive ? 'text-white' : 'text-slate-600'}`}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* List */}
      <View className="flex-1 bg-slate-100">
        {loading && payments.length === 0 ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color={palette.primary} />
          </View>
        ) : (
          <FlatList
            data={payments}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={refreshPayments}
                tintColor={palette.primary}
                colors={[palette.primary]}
              />
            }
            ListEmptyComponent={
              <View className="py-8 items-center">
                <Ionicons name="cash-outline" size={48} color={palette.icon} />
                <Text className="text-center text-lg mt-2 text-muted">
                  No payments found
                </Text>
              </View>
            }
            renderItem={selectable(selection, ({ item }) => {
              const statusStyle = getStatusStyle(item.paymentMode || item.status);
              return (
                <Pressable
                  onPress={() => handlePaymentPress(item)}
                  className="bg-white rounded-md mb-4 p-5 shadow-sm border border-slate-100"
                >
                  <View className="flex-row items-center justify-between mb-3">
                    <View className="flex-row items-center flex-1">
                      <View className="w-12 h-12 items-center justify-center rounded-full mr-3 bg-primary/10">
                        <Ionicons name="card-outline" size={24} color={palette.primary} />
                      </View>
                      <View className="flex-1">
                        <Text className="text-lg font-bold text-ink">
                          {getCustomerName(item)}
                        </Text>
                        <Text className="text-sm text-muted">
                          {new Date(item.paymentDate).toLocaleDateString()}
                        </Text>
                      </View>
                    </View>

                    {/* Status Badge */}
                    <View className={`px-3 py-1 rounded-full flex-row items-center ${statusStyle.bg}`}>
                      <Text className={`text-xs font-bold ${statusStyle.text}`}>
                        {item.paymentMode || item.status}
                      </Text>
                    </View>
                  </View>

                  {/* Divider */}
                  <View className="mt-3 pt-3 flex-row justify-between border-t border-slate-100">
                    <View>
                      <Text className="text-xs font-bold text-icon uppercase">
                        Payment Date
                      </Text>
                      <Text className="text-base font-bold text-ink">
                        {new Date(item.paymentDate).toLocaleDateString()}
                      </Text>
                    </View>

                    <View className="items-end">
                      <Text className="text-xs font-bold text-icon uppercase">
                        Amount
                      </Text>
                      <Text className="text-xl font-bold text-primary">
                        {item.currency} {Number(item.amountReceived ?? item.amount ?? 0).toFixed(2)}
                      </Text>
                    </View>
                  </View>
                </Pressable>
              );
            })}
          />
        )}
      </View>

      {/* Modals */}
      <StandardModal
        visible={showAddForm}
        onClose={handleCloseAdd}
      >
        <PaymentForm
          onSave={handleSaveSuccess}
          onCancel={handleCloseAdd}
          loading={formLoading}
        />
      </StandardModal>

      <StandardModal
        visible={showEditForm}
        onClose={handleCloseEdit}
      >
        <PaymentForm
          payment={editingPayment}
          onSave={handleSaveSuccess}
          onCancel={handleCloseEdit}
          loading={formLoading}
        />
      </StandardModal>
    </View>
  );
};

export default PaymentList;
