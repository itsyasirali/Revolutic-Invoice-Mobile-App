import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Ionicons } from '@expo/vector-icons';
import axios from '@/lib/api';
import { showToast } from '@/lib/toast';
import { useCustomerOptions, useExpenseCategoryOptions } from '@/hooks/common/useLookups';
import InputField from '@/components/ui/InputField';
import SearchableDropdown from '@/components/ui/SearchableDropdown';
import { FormShell, ToggleRow } from '@/components/records/FormParts';
import { colors } from '@/lib/colors';

const today = () => new Date().toISOString().slice(0, 10);

interface Props {
  expense?: any | null;
  onCancel: () => void;
  onSuccess: () => void;
}

const ExpenseForm: React.FC<Props> = ({ expense, onCancel, onSuccess }) => {
  const isEditing = !!expense?.id;
  const { options: customerOptions, customers } = useCustomerOptions();
  const { options: categoryOptions } = useExpenseCategoryOptions();

  const [expenseDate, setExpenseDate] = useState(String(expense?.expenseDate || today()).slice(0, 10));
  const [categoryName, setCategoryName] = useState<string | number>(expense?.category?.name ?? '');
  const [customerId, setCustomerId] = useState<string | number>(expense?.customerId ?? '');
  const [description, setDescription] = useState(expense?.description || '');
  const [amount, setAmount] = useState(expense?.amount != null ? String(expense.amount) : '');
  const [taxPercent, setTaxPercent] = useState(expense?.taxPercent != null ? String(expense.taxPercent) : '');
  const [billable, setBillable] = useState<boolean>(!!expense?.billable);
  const [receipt, setReceipt] = useState<{ uri: string; name: string; type: string } | null>(null);
  const [removeReceipt, setRemoveReceipt] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // A saved expense keeps its currency; otherwise it follows the selected customer.
  const currency: string =
    (isEditing && String(customerId) === String(expense?.customerId ?? '') ? expense?.currency : undefined) ??
    (customers.find((c: any) => String(c.id) === String(customerId))?.currency || 'PKR');
  const existingReceipt = !removeReceipt && !receipt ? expense?.attachment : null;

  const pickReceipt = async () => {
    const res = await DocumentPicker.getDocumentAsync({
      type: ['image/*', 'application/pdf'],
      copyToCacheDirectory: true,
      multiple: false,
    });
    if (res.canceled || !res.assets?.[0]) return;
    const a = res.assets[0];
    setReceipt({ uri: a.uri, name: a.name || 'receipt', type: a.mimeType || 'application/octet-stream' });
    setRemoveReceipt(false);
  };

  const handleSave = async () => {
    if (!(Number(amount) > 0)) return setError('Enter an amount greater than 0');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(expenseDate)) return setError('Date must be YYYY-MM-DD');
    setSaving(true);
    setError(null);
    try {
      const body: Record<string, any> = {
        expenseDate,
        categoryName,
        ...(categoryName ? {} : { categoryId: null }),
        customerId: customerId || null,
        currency,
        description,
        amount: Number(amount),
        taxPercent: Number(taxPercent) || 0,
        billable,
      };
      // A receipt goes up as multipart (same fields the web form sends); otherwise plain JSON.
      let payload: any = body;
      let config: any;
      if (receipt || removeReceipt) {
        const form = new FormData();
        Object.entries(body).forEach(([k, v]) => {
          if (v !== null && v !== undefined && v !== '') form.append(k, String(v));
        });
        if (receipt) form.append('attachment', { uri: receipt.uri, name: receipt.name, type: receipt.type } as any);
        if (removeReceipt && !receipt) form.append('removeAttachment', 'true');
        payload = form;
        config = { headers: { 'Content-Type': 'multipart/form-data' } };
      }
      if (isEditing) await axios.put(`/api/expenses/${expense.id}`, payload, config);
      else await axios.post('/api/expenses', payload, config);
      showToast('success', isEditing ? 'Expense updated' : 'Expense created');
      onSuccess();
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Failed to save expense');
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormShell title={isEditing ? 'Edit Expense' : 'Add Expense'} saving={saving} onCancel={onCancel} onSave={handleSave} error={error}>
      <InputField label="Date *" value={expenseDate} onChangeText={setExpenseDate} placeholder="YYYY-MM-DD" />
      <View className="flex-row gap-3">
        <View className="flex-[1.4]">
          <SearchableDropdown
            label="Category"
            placeholder="Select Category..."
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
        </View>
        <View className="flex-1">
          <InputField label="Amount *" value={amount} onChangeText={setAmount} placeholder="0.00" keyboardType="numeric" />
        </View>
        <View className="flex-1">
          <InputField label="Tax %" value={taxPercent} onChangeText={setTaxPercent} placeholder="0" keyboardType="numeric" />
        </View>
      </View>
      <SearchableDropdown
        label="Customer"
        placeholder="Select Customer..."
        searchPlaceholder="Search customers..."
        value={customerId}
        options={customerOptions}
        onSelect={(o) => setCustomerId(o.value)}
        // Expenses already linked to a project must keep the project's customer.
        disabled={!!expense?.projectId}
        clearable={!expense?.projectId}
        onClear={() => setCustomerId('')}
        leftIcon={<Ionicons name="person-outline" size={18} color={colors.primary} />}
        containerStyle="mb-5"
      />
      <ToggleRow label="Billable to customer" value={billable} onChange={setBillable} />
      <InputField
        label="Description"
        value={description}
        onChangeText={setDescription}
        placeholder="What was this for?"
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
