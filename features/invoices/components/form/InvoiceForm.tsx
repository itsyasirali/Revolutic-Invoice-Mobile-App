import KeyboardScrollView from '@/components/ui/KeyboardScrollView';
import { PAYMENT_TERMS } from '@/features/invoices/helpers/dueDate';
import ToggleRow from '@/components/records/FormParts/ToggleRow';
import sanitizeAmount from '@/lib/utils/money/sanitizeAmount';
import React from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import useInvoiceForm from '@/features/invoices/hooks/form/useInvoiceForm';
import { Ionicons } from '@expo/vector-icons';
import InputField from '@/components/ui/InputField';
import SearchableDropdown from '@/components/ui/SearchableDropdown';
import { InvoiceFormProps } from '@/features/invoices/types/invoice/form';
import { colors } from '@/lib/colors';

const InvoiceForm: React.FC<InvoiceFormProps> = ({ initialData, sourceUrl, sourceBody, onCancel, onSaveSuccess }) => {
  const {
    isEditing,
    invoiceNumber,
    setInvoiceNumber,
    invoiceDate,
    dueDate,
    terms,
    changeTerms,
    includePrevious,
    setIncludePrevious,
    customer,
    discountPercent,
    shipping,
    setShipping,
    showShipping,
    setDiscountPercent,
    taxPercent,
    setTaxPercent,
    notes,
    setNotes,
    items,
    loading,
    customerOptions,
    itemDropdownOptions,
    showInvoiceDatePicker,
    setShowInvoiceDatePicker,
    showDueDatePicker,
    setShowDueDatePicker,
    handleDateChange,
    handleCustomerSelect,
    handleClearCustomer,
    handleItemSelect,
    handleItemChange,
    addItemRow,
    handleSubmit,
    handlePreview,
    subTotalFormatted,
    grandTotalFormatted,
    previousDueFormatted,
  } = useInvoiceForm(initialData, onSaveSuccess, sourceUrl, sourceBody);

  return (
    <View className="flex-1 bg-white">
      <View className="px-4 py-5 bg-white border-b border-slate-200 flex-row justify-between items-center z-10">
        <Pressable onPress={onCancel}>
          <Text className="text-primary font-semibold text-base">Cancel</Text>
        </Pressable>
        <Text className="font-bold text-lg text-ink">
          {isEditing ? 'Edit Invoice' : 'New Invoice'}
        </Text>
        <Pressable onPress={handleSubmit} disabled={loading}>
          {loading ? (
            <ActivityIndicator size="small" color={colors.primary} />
          ) : (
            <Text className="text-primary font-bold text-base">{isEditing ? 'Update' : 'Create'}</Text>
          )}
        </Pressable>
      </View>

      <KeyboardScrollView
        className="flex-1 px-4 py-4"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="bg-white p-4 rounded-md mb-4 shadow-sm border border-slate-200">
          <InputField
            label="Invoice Number"
            value={invoiceNumber}
            onChangeText={setInvoiceNumber}
            placeholder="Auto (INV-0001)"
            containerStyle="mb-3"
          />

          <SearchableDropdown
            label="Payment Terms"
            value={terms}
            options={PAYMENT_TERMS.map((t) => ({ label: t, value: t }))}
            onSelect={(o) => changeTerms(String(o.value))}
            containerStyle="mb-3"
          />

          <View className="flex-row gap-3 mb-1">
            <Pressable onPress={() => setShowInvoiceDatePicker(true)} className="flex-1">
              <InputField
                label="Invoice Date"
                value={invoiceDate}
                editable={false}
                placeholder="YYYY-MM-DD"
                containerStyle="mb-0"
                rightIcon={<Ionicons name="calendar-outline" size={20} color={colors.icon} />}
              />
            </Pressable>

            <Pressable onPress={() => setShowDueDatePicker(true)} className="flex-1">
              <InputField
                label="Due Date"
                value={dueDate}
                editable={false}
                placeholder="YYYY-MM-DD"
                containerStyle="mb-0"
                rightIcon={<Ionicons name="calendar-outline" size={20} color={colors.icon} />}
              />
            </Pressable>
          </View>

          {showInvoiceDatePicker && (
            <DateTimePicker value={new Date(invoiceDate)} mode="date" display="default" onChange={handleDateChange} />
          )}
          {showDueDatePicker && (
            <DateTimePicker value={new Date(dueDate)} mode="date" display="default" onChange={handleDateChange} />
          )}
        </View>

        <View className="bg-white p-4 rounded-md mb-4 shadow-sm border border-slate-200">
          <SearchableDropdown
            label="Customer *"
            value={customer?.id || ''}
            options={customerOptions}
            onSelect={handleCustomerSelect}
            clearable
            onClear={handleClearCustomer}
            leftIcon={<Ionicons name="person-outline" size={18} color={colors.primary} />}
            containerStyle="mb-0"
          />
        </View>

        <View className="mb-4 bg-white p-4 rounded-md shadow-sm border border-slate-200">
          <Text className="font-bold text-base mb-2 text-ink px-1">Items</Text>
          {items.map((item, index) => (
            <View key={item.id} className="mb-6 border-b border-slate-100 pb-4 last:border-0 last:pb-0 relative">
              <View className="absolute right-0 top-0">
                <Text className="text-xs font-bold text-icon">#{index + 1}</Text>
              </View>

              <Text className="text-xs font-semibold text-muted mb-1">Item</Text>
              {!item.itemId && item.title ? (
                // A converted line has no catalog item, so it shows its own title and description.
                <View className="bg-slate-100 border border-slate-200 rounded-md px-3 py-2.5 mb-2">
                  <Text className="text-ink font-semibold">{item.title}</Text>
                  {!!item.description && <Text className="text-muted text-xs mt-0.5">{item.description}</Text>}
                </View>
              ) : (
                <SearchableDropdown
                  value={item.itemId || ''}
                  options={itemDropdownOptions}
                  onSelect={(opt) => handleItemSelect(item.id, String(opt.value))}
                  containerStyle="mb-2"
                  leftIcon={<Ionicons name="cube-outline" size={18} color={colors.primary} />}
                />
              )}

              <View className="flex-row gap-3 mb-2">
                <View className="flex-1">
                  <Text className="text-xs font-semibold text-muted mb-1">Quantity</Text>
                  <InputField
                    label=""
                    value={String(item.quantity)}
                    onChangeText={(val) => handleItemChange(item.id, 'quantity', sanitizeAmount(val))}
                    placeholder="0"
                    keyboardType="decimal-pad"
                    containerStyle="mb-0"
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-xs font-semibold text-muted mb-1">Unit</Text>
                  <InputField
                    label=""
                    value={item.unit}
                    onChangeText={(val) => handleItemChange(item.id, 'unit', val)}
                    placeholder="Unit"
                    containerStyle="mb-0"
                    editable={false}
                    inputStyle="bg-slate-100 text-muted"
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-xs font-semibold text-muted mb-1">Rate</Text>
                  <InputField
                    label=""
                    value={String(item.rate)}
                    placeholder="0.00"
                    containerStyle="mb-0"
                    editable={false}
                    inputStyle="bg-slate-100 text-muted"
                  />
                </View>
              </View>
            </View>
          ))}

          <Pressable onPress={addItemRow} className="bg-primary/10 border border-primary/20 p-3 rounded-md items-center flex-row justify-center mt-2">
            <Ionicons name="add-circle-outline" size={20} color={colors.primary} />
            <Text className="text-primary font-bold ml-2">Add Item</Text>
          </Pressable>
        </View>

        <View className="bg-white p-4 rounded-md mb-4 shadow-sm border border-slate-200">
          <InputField
            label="Notes & Terms"
            value={notes}
            onChangeText={setNotes}
            placeholder="Enter notes and terms here..."
            multiline
            numberOfLines={4}
            inputStyle="min-h-[100px]"
            textAlignVertical="top"
            containerStyle="mb-0"
          />
        </View>

        <View className="mb-20 px-2">
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-gray-500 text-sm font-semibold">Discount (%)</Text>
            <View className="w-20">
              <InputField
                label=""
                value={discountPercent}
                onChangeText={(v) => setDiscountPercent(sanitizeAmount(v))}
                keyboardType="decimal-pad"
                placeholder="0"
                containerStyle="mb-0"
                inputStyle="text-right py-1 px-2 h-10"
              />
            </View>
          </View>
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-gray-500 text-sm font-semibold">Tax (%)</Text>
            <View className="w-20">
              <InputField
                label=""
                value={taxPercent}
                onChangeText={(v) => setTaxPercent(sanitizeAmount(v))}
                keyboardType="decimal-pad"
                placeholder="0"
                containerStyle="mb-0"
                inputStyle="text-right py-1 px-2 h-10"
              />
            </View>
          </View>
          {showShipping && (
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-gray-500 text-sm font-semibold">Shipping</Text>
              <View className="w-24">
                <InputField
                  label=""
                  value={shipping}
                  onChangeText={(v) => setShipping(sanitizeAmount(v))}
                  keyboardType="decimal-pad"
                  placeholder="0.00"
                  containerStyle="mb-0"
                  inputStyle="text-right py-1 px-2 h-10"
                />
              </View>
            </View>
          )}
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-gray-500 text-sm font-semibold">Subtotal</Text>
            <Text className="text-ink text-sm font-bold">{subTotalFormatted}</Text>
          </View>
          {customer && (
            <>
              <View className="flex-row justify-between items-center mb-1">
                <Text className="text-gray-500 text-sm font-semibold">Previous Remaining</Text>
                <Text className="text-ink text-sm font-bold">{previousDueFormatted}</Text>
              </View>
              {Number(previousDueFormatted) > 0 && (
                <ToggleRow label="Include previous remaining" value={includePrevious} onChange={setIncludePrevious} />
              )}
              <View className="flex-row justify-between items-center mb-2 px-1 pt-2 border-t border-slate-200">
                <Text className="text-ink font-bold text-base">Grand Total</Text>
                <Text className="text-danger-dark font-extrabold text-base">
                  {grandTotalFormatted} {customer.currency || 'PKR'}
                </Text>
              </View>
            </>
          )}
        </View>

        {/* Saving from the preview would not mark the converted record as billed */}
        {!sourceUrl && (
          <Pressable
            className={`p-4 rounded-xl items-center mb-12 ${customer ? 'bg-primary' : 'bg-gray-300'}`}
            onPress={handlePreview}
            disabled={loading || !customer}
          >
            <Text className="text-white font-bold text-base">Preview Invoice</Text>
          </Pressable>
        )}
      </KeyboardScrollView>
    </View>
  );
};

export default InvoiceForm;
