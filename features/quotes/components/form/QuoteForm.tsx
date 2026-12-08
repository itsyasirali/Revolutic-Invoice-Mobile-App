import DateTimeField from '@/components/ui/DateTimeField';
import sanitizeAmount from '@/lib/utils/money/sanitizeAmount';
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import formatMoney from '@/lib/utils/money/formatMoney';
import InputField from '@/components/ui/InputField';
import SearchableDropdown from '@/components/ui/SearchableDropdown';
import FormShell from '@/components/records/FormParts/FormShell';
import { colors } from '@/lib/colors';
import type { QuoteFormProps } from '@/features/quotes/types/props';
import useQuoteForm from '@/features/quotes/hooks/form/useQuoteForm/useQuoteForm';
import emptyLine from '@/features/quotes/hooks/form/useQuoteForm/emptyLine';

const QuoteForm: React.FC<QuoteFormProps> = ({ quote, onCancel, onSuccess }) => {
  const { isEditing, customerOptions, itemOptions, customerId, setCustomerId, quoteDate, setQuoteDate, expiryDate, setExpiryDate, referenceNumber, setReferenceNumber, lines, setLines, discountPercent, setDiscountPercent, taxPercent, setTaxPercent, shipping, setShipping, notes, setNotes, terms, setTerms, saving, error, currency, showShipping, totals, setLine, pickItem, handleSave } = useQuoteForm({ quote, onSuccess });

  return (
    <FormShell title={isEditing ? 'Edit Quote' : 'Add Quote'} saving={saving} isEditing={isEditing} onCancel={onCancel} onSave={handleSave} error={error}>
      <SearchableDropdown
        label="Customer *"
        value={customerId}
        options={customerOptions}
        onSelect={(o) => setCustomerId(o.value)}
        leftIcon={<Ionicons name="person-outline" size={18} color={colors.primary} />}
        containerStyle="mb-5"
      />
      <View className="flex-row gap-3">
        <View className="flex-1">
          <DateTimeField label="Quote Date *" value={quoteDate} onChange={setQuoteDate} />
        </View>
        <View className="flex-1">
          <DateTimeField label="Expiry Date *" value={expiryDate} onChange={setExpiryDate} minimumDate={quoteDate ? new Date(`${quoteDate}T00:00:00`) : undefined} />
        </View>
      </View>
      <InputField label="Reference Number" value={referenceNumber} onChangeText={setReferenceNumber} placeholder="Enter reference number" />

      <Text className="text-sm font-semibold mb-2 text-ink">Items</Text>
      {lines.map((l, i) => (
        <View key={i} className="bg-white rounded-md border border-slate-200 p-3 mb-3">
          <SearchableDropdown
            value={l.itemId}
            options={itemOptions}
            onSelect={(o) => pickItem(i, o.value)}
            containerStyle="mb-3"
          />
          <InputField
            value={l.name}
            onChangeText={(v) => setLine(i, { name: v })}
            placeholder="Enter item name"
            containerStyle="mb-3"
          />
          <View className="flex-row gap-2">
            <View className="flex-1">
              <InputField label="Qty" labelStyle="text-xs font-semibold text-muted mb-1" value={l.quantity} onChangeText={(v) => setLine(i, { quantity: sanitizeAmount(v) })} keyboardType="decimal-pad" containerStyle="mb-0" />
            </View>
            <View className="flex-1">
              <InputField label="Rate" labelStyle="text-xs font-semibold text-muted mb-1" value={l.rate} onChangeText={(v) => setLine(i, { rate: sanitizeAmount(v) })} keyboardType="decimal-pad" placeholder="0.00" containerStyle="mb-0" />
            </View>
          </View>
          {lines.length > 1 && (
            <Pressable onPress={() => setLines((p) => p.filter((_, idx) => idx !== i))} className="self-end mt-3 flex-row items-center">
              <Ionicons name="trash-outline" size={16} color={colors.dangerDark} />
              <Text className="text-danger-dark text-sm ml-1">Remove</Text>
            </Pressable>
          )}
        </View>
      ))}
      <Pressable onPress={() => setLines((p) => [...p, emptyLine()])} className="flex-row items-center mb-5">
        <Ionicons name="add-circle-outline" size={20} color={colors.primary} />
        <Text className="text-primary font-bold ml-2">Add Item</Text>
      </Pressable>

      <View className="flex-row gap-3">
        <View className="flex-1">
          <InputField label="Discount %" value={discountPercent} onChangeText={(v) => setDiscountPercent(sanitizeAmount(v))} keyboardType="decimal-pad" placeholder="0" />
        </View>
        <View className="flex-1">
          <InputField label="Tax %" value={taxPercent} onChangeText={(v) => setTaxPercent(sanitizeAmount(v))} keyboardType="decimal-pad" placeholder="0" />
        </View>
        <View className="flex-1">
          {showShipping && <InputField label="Shipping" value={shipping} onChangeText={(v) => setShipping(sanitizeAmount(v))} keyboardType="decimal-pad" placeholder="0.00" />}
        </View>
      </View>

      <View className="bg-white rounded-md border border-slate-200 p-4 mb-5">
        <View className="flex-row justify-between mb-1">
          <Text className="text-muted">Subtotal</Text>
          <Text className="text-ink font-semibold">{formatMoney(totals.sub, currency)}</Text>
        </View>
        <View className="flex-row justify-between mb-2">
          <Text className="text-muted">Discount</Text>
          <Text className="text-ink font-semibold">-{formatMoney(totals.disc, currency)}</Text>
        </View>
        <View className="flex-row justify-between mb-2">
          <Text className="text-muted">Tax</Text>
          <Text className="text-ink font-semibold">{formatMoney(totals.tax, currency)}</Text>
        </View>
        <View className="flex-row justify-between pt-2 border-t border-slate-100">
          <Text className="text-ink font-bold text-base">Total</Text>
          <Text className="text-ink font-bold text-base">{formatMoney(totals.total, currency)}</Text>
        </View>
      </View>

      <InputField
        label="Notes"
        value={notes}
        onChangeText={setNotes}
        placeholder="Enter notes"
        multiline
        numberOfLines={3}
        inputStyle="text-ink text-base flex-1 h-20"
        textAlignVertical="top"
      />
      <InputField
        label="Terms & Conditions"
        value={terms}
        onChangeText={setTerms}
        placeholder="Enter terms and conditions"
        multiline
        numberOfLines={3}
        inputStyle="text-ink text-base flex-1 h-20"
        textAlignVertical="top"
      />
    </FormShell>
  );
};

export default QuoteForm;
