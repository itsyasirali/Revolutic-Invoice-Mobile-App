import KeyboardLift from '@/components/ui/KeyboardLift';
import Tabs from '@/components/ui/Tabs';
import React from 'react';
import { View, Text, Pressable, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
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
  const { rows: payments, menu } = usePaymentListMenu(unsorted);


  return (
    <View className="flex-1 bg-background">
      <ListPageHeader title="Payments" onAddPress={handleOpenAdd} menu={menu} />

      {/* Search Bar */}
      <View className="px-4 py-3 bg-background">
        <InputField
          label=""
          placeholder="Search payments..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          containerStyle="mb-0"
          inputStyle="bg-slate-50 text-ink text-base"
          leftIcon={<Ionicons name="search" size={20} color={palette.icon} />}
        />
      </View>

      {/* Filter Tabs */}
      <Tabs
        tabs={filterTabs}
        active={filterTabs.find((tab) => tab.key.toLowerCase() === filter.toLowerCase())?.key ?? filterTabs[0].key}
        onChange={(key) => setFilter(key.toLowerCase())}
      />

      {/* List */}
      <View className="flex-1 bg-background">
        {loading && payments.length === 0 ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color={palette.primary} />
          </View>
        ) : (
          <KeyboardLift>
            <FlatList
              keyboardShouldPersistTaps="handled"
              data={payments}
              keyExtractor={(item) => String(item.id)}
              contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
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
              renderItem={({ item }) => {
                const statusStyle = getStatusStyle(item.paymentMode || item.status || '');
                return (
                  <Pressable
                    onPress={() => handlePaymentPress(item)}
                    className="bg-white rounded-md mb-4 p-5 shadow-sm border border-slate-200"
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
                            {new Date(item.paymentDate ?? '').toLocaleDateString()}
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
                          {new Date(item.paymentDate ?? '').toLocaleDateString()}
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
              }}
            />
          </KeyboardLift>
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
          payment={editingPayment ?? undefined}
          onSave={handleSaveSuccess}
          onCancel={handleCloseEdit}
          loading={formLoading}
        />
      </StandardModal>
    </View>
  );
};

export default PaymentList;
