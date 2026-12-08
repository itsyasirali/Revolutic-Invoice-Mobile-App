import DateTimeField from '@/components/ui/DateTimeField';
import sanitizeAmount from '@/lib/utils/money/sanitizeAmount';
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import InputField from '@/components/ui/InputField';
import SearchableDropdown from '@/components/ui/SearchableDropdown';
import FormShell from '@/components/records/FormParts/FormShell';
import ToggleRow from '@/components/records/FormParts/ToggleRow';
import { colors } from '@/lib/colors';
import useExpenseForm from '@/features/expenses/hooks/form/useExpenseForm';
import type { ExpenseFormProps } from '@/features/expenses/types/props';

const ExpenseForm: React.FC<ExpenseFormProps> = ({ expense, onCancel, onSuccess }) => {
  const { isEditing, customerOptions, categoryOptions, expenseDate, setExpenseDate, categoryName, setCategoryName, customerId, setCustomerId, projectId, setProjectId, projectOptions, description, setDescription, amount, setAmount, taxPercent, setTaxPercent, billable, setBillable, receipt, setReceipt, setRemoveReceipt, saving, error, existingReceipt, pickReceipt, handleSave } = useExpenseForm({ expense, onSuccess });

  return (
    <FormShell title={isEditing ? 'Edit Expense' : 'Add Expense'} saving={saving} isEditing={isEditing} onCancel={onCancel} onSave={handleSave} error={error}>
      <DateTimeField label="Date *" value={expenseDate} onChange={setExpenseDate} />
      <SearchableDropdown
        label="Category"
        searchPlaceholder="Search or type a new category"
        value={categoryName}
        options={
          categoryName && !categoryOptions.some((o) => o.value === categoryName)
            ? [{ label: String(categoryName), value: categoryName }, ...categoryOptions]
            : categoryOptions
        }
        onCreate={setCategoryName}
        onSelect={(o) => setCategoryName(o.value)}
        clearable
        onClear={() => setCategoryName('')}
        containerStyle="mb-5"
      />
      <InputField label="Amount *" value={amount} onChangeText={(v) => setAmount(sanitizeAmount(v))} placeholder="Enter amount" keyboardType="decimal-pad" />
      <InputField label="Tax %" value={taxPercent} onChangeText={(v) => setTaxPercent(sanitizeAmount(v))} placeholder="Enter tax %" keyboardType="decimal-pad" />
      <SearchableDropdown
        label="Project"
        value={projectId}
        options={projectOptions}
        onSelect={(o) => setProjectId(o.value)}
        clearable
        onClear={() => setProjectId('')}
        leftIcon={<Ionicons name="briefcase-outline" size={18} color={colors.primary} />}
        containerStyle="mb-5"
      />
      <SearchableDropdown
        label="Customer"
        value={customerId}
        options={customerOptions}
        onSelect={(o) => setCustomerId(o.value)}
        disabled={!!projectId}
        clearable={!projectId}
        onClear={() => setCustomerId('')}
        leftIcon={<Ionicons name="person-outline" size={18} color={colors.primary} />}
        containerStyle="mb-5"
      />
      <ToggleRow label="Billable to customer" value={billable} onChange={setBillable} />
      <InputField
        label="Description"
        value={description}
        onChangeText={setDescription}
        placeholder="Enter description"
        multiline
        numberOfLines={3}
        inputStyle="text-ink text-base flex-1 h-20"
        textAlignVertical="top"
      />
      <View className="mb-5">
        <Text className="text-sm font-semibold mb-2 text-ink">Receipt</Text>
        <Pressable
          onPress={pickReceipt}
          className="flex-row items-center bg-white border border-dashed border-line rounded-md px-4 py-3.5 active:bg-slate-50"
        >
          <Ionicons name="attach-outline" size={20} color={colors.primary} />
          <Text className="ml-2 text-slate-700 flex-1" numberOfLines={1}>
            {receipt ? receipt.name : existingReceipt ? 'Receipt attached (tap to replace)' : 'Attach image or PDF'}
          </Text>
          {(receipt || existingReceipt) && (
            <Pressable
              onPress={() => {
                setReceipt(null);
                setRemoveReceipt(true);
              }}
              hitSlop={8}
            >
              <Ionicons name="close-circle" size={20} color={colors.icon} />
            </Pressable>
          )}
        </Pressable>
      </View>
    </FormShell>
  );
};

export default ExpenseForm;
