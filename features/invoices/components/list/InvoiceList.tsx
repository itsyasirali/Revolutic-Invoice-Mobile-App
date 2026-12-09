import KeyboardLift from '@/components/ui/KeyboardLift';
import Tabs from '@/components/ui/Tabs';
import React from 'react';
import { View, Text, Pressable, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import useInvoiceList from '@/features/invoices/hooks/list/useInvoiceList/useInvoiceList';
import { Ionicons } from '@expo/vector-icons';
import InvoiceForm from '@/features/invoices/components/form/InvoiceForm';
import InputField from '@/components/ui/InputField';
import StandardModal from '@/components/ui/StandardModal';
import useInvoiceListMenu from '@/hooks/common/ui/listMenus/useInvoiceListMenu';
import ListPageHeader from '@/components/ui/ListPageHeader';
import { colors as palette } from '@/lib/colors';

const InvoiceList = () => {
    const {
        invoices: unsorted,
        loading,
        refreshing,
        filter,
        setFilter,
        searchQuery,
        setSearchQuery,
        filterTabs,
        refreshInvoices,
        showAddForm,
        showEditForm,
        editingInvoice,
        handleCancel,
        handleOpenAdd,
        handleSaveSuccess,
        handleInvoicePress,
        getStatusStyle,
    } = useInvoiceList();
  const { rows: invoices, menu } = useInvoiceListMenu(unsorted);


    return (
        <View className="flex-1 bg-background">
            <ListPageHeader title="Invoices" onAddPress={handleOpenAdd} menu={menu} />

            {/* Search Bar */}
            <View className="px-4 py-3 bg-background">
                <InputField
                    label=""
                    placeholder="Search invoices..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    containerStyle="mb-0"
                    inputStyle="bg-slate-50 text-ink text-base"
                    leftIcon={<Ionicons name="search" size={20} color={palette.icon} />}
                />
            </View>

            {/* Filter Tabs */}
            <Tabs tabs={filterTabs} active={filter} onChange={setFilter} />

            {/* List */}
            <View className="flex-1 bg-background">
                {loading && invoices.length === 0 ? (
                    <View className="flex-1 justify-center items-center">
                        <ActivityIndicator size="large" color={palette.primary} />
                        <Text className="text-center text-slate-600 mt-2">Loading...</Text>
                    </View>
                ) : (
                    <KeyboardLift>
                      <FlatList
                        keyboardShouldPersistTaps="handled"
                          data={invoices}
                          keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                          contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
                          refreshControl={
                              <RefreshControl
                                  refreshing={refreshing}
                                  onRefresh={refreshInvoices}
                                  tintColor={palette.primary}
                                  colors={[palette.primary]}
                      />
                          }
                          ListEmptyComponent={
                              <View className="py-8 items-center">
                                  <Ionicons name="receipt-outline" size={48} color={palette.icon} />
                                  <Text className="text-center text-lg mt-2 text-muted">
                                      No {filter === 'all' ? '' : filter} invoices found
                                  </Text>
                              </View>
                          }
                          renderItem={({ item }) => {
                              const statusStyle = getStatusStyle(item.status);
                              return (
                                  <Pressable
                                      onPress={() => handleInvoicePress(item)}
                                      className="bg-white rounded-md mb-4 p-5 shadow-sm border border-slate-200"
                                  >
                                      <View className="flex-row items-center justify-between mb-3">
                                          <View className="flex-row items-center flex-1">
                                              <View className="w-12 h-12 items-center justify-center rounded-full mr-3 bg-primary/10">
                                                  <Ionicons name="receipt-outline" size={24} color={palette.primary} />
                                              </View>
                                              <View className="flex-1">
                                                  <Text className="text-lg font-bold text-ink">
                                                      {item.invoiceNumber}
                                                  </Text>
                                                  <Text className="text-sm text-muted">
                                                      {item.customerName}
                                                  </Text>
                                              </View>
                                          </View>

                                          {/* Status Badge */}
                                          <View className={`px-3 py-1 rounded-full flex-row items-center border ${statusStyle.bg} ${statusStyle.border}`}>
                                              <Text className={`text-xs font-bold ${statusStyle.text}`}>
                                                  {item.status}
                                              </Text>
                                          </View>
                                      </View>

                                      {/* Divider */}
                                      <View className="mt-3 pt-3 flex-row justify-between border-t border-slate-100">
                                          <View>
                                              <Text className="text-xs font-bold text-icon uppercase">
                                                  Due Date
                                              </Text>
                                              <Text className="text-base font-bold text-ink">
                                                  {new Date(item.dueDate).toLocaleDateString()}
                                              </Text>
                                          </View>

                                          <View className="items-end">
                                              <Text className="text-xs font-bold text-icon uppercase">
                                                  Total
                                              </Text>
                                              <Text className="text-xl font-bold text-primary">
                                                  {item.currency} {Number(item.amount || 0).toFixed(2)}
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
            <StandardModal visible={showAddForm} onClose={handleCancel}>
                <InvoiceForm
                    onCancel={handleCancel}
                    onSaveSuccess={handleSaveSuccess}
                />
            </StandardModal>

            <StandardModal visible={showEditForm} onClose={handleCancel}>
                {editingInvoice && (
                    <InvoiceForm
                        initialData={editingInvoice}
                        onCancel={handleCancel}
                        onSaveSuccess={handleSaveSuccess}
                    />
                )}
            </StandardModal>
        </View>
    );
};

export default InvoiceList;

