import React from 'react';
import { View, Text, Pressable, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import StatementDateField from '@/features/customers/components/statement/StatementDateField';
import SearchableDropdown from '@/components/ui/SearchableDropdown';
import formatMoney from '@/lib/utils/money/formatMoney';
import statementRangeOptions from '@/features/customers/helpers/statement/statementRangeOptions';
import useCustomerStatement from '@/features/customers/hooks/statement/useCustomerStatement';
import type { StatementRange } from '@/features/customers/types/statement';
import { colors } from '@/lib/colors';

/** Statement of account: pick a period, review the ledger, download the PDF or email it. */
const CustomerStatement: React.FC<{ embeddedId?: string }> = ({ embeddedId }) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams();
  // Inside the customer's tabs the id is passed in and there is no screen header
  const customerId = embeddedId ?? (Array.isArray(id) ? id[0] : id);
  const { loading, rows, hasData, totals, currency, customerName, periodLabel, downloading, range, setRange, from, setFrom, to, setTo, handleDownload } =
    useCustomerStatement(customerId);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const actions = hasData && (
          <>
          <Pressable onPress={handleDownload} disabled={downloading} hitSlop={8} className="mr-4">
            {downloading ? <ActivityIndicator size="small" color={colors.primary} /> : <Ionicons name="download-outline" size={24} color={colors.primary} />}
          </Pressable>
          <Pressable
            onPress={() => router.push({ pathname: '/customers/statement-email' as any, params: { id: String(customerId), range, from, to } })}
            hitSlop={8}
          >
            <Ionicons name="mail-outline" size={24} color={colors.primary} />
          </Pressable>
          </>
  );

  return (
    <View className="flex-1 bg-white">
      {embeddedId ? (
        hasData && <View className="flex-row justify-end px-4 py-3 border-b border-gray-200">{actions}</View>
      ) : (
        <View className="flex-row items-center justify-between px-4 pb-3 border-b border-gray-200" style={{ paddingTop: insets.top + 8 }}>
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <Ionicons name="arrow-back" size={24} color={colors.black} />
          </Pressable>
          <Text className="text-xl font-bold">Statement</Text>
          <View className="flex-row items-center min-w-6">
            {actions}
          </View>
        </View>
      )}

      <ScrollView className="flex-1 bg-slate-100" contentContainerStyle={{ padding: 16, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        <View className="bg-white rounded-md border border-slate-100 p-4 mb-4">
          <Text className="text-lg font-semibold text-ink">{customerName}</Text>
          <Text className="text-muted mb-4">{periodLabel}</Text>
          <SearchableDropdown
            label="Period"
            value={range}
            options={statementRangeOptions}
            onSelect={(o) => setRange(o.value as StatementRange)}
            containerStyle={range === 'custom' ? 'mb-3' : 'mb-0'}
          />
          {range === 'custom' && (
            <View className="flex-row gap-3">
              <View className="flex-1">
                <StatementDateField label="From" value={from} onChange={setFrom} maximumDate={to ? new Date(`${to}T00:00:00`) : undefined} />
              </View>
              <View className="flex-1">
                <StatementDateField label="To" value={to} onChange={setTo} minimumDate={from ? new Date(`${from}T00:00:00`) : undefined} />
              </View>
            </View>
          )}
        </View>

        <View className="bg-white rounded-md border border-slate-100 p-4 mb-4">
          <View className="flex-row justify-between mb-1">
            <Text className="text-muted">Invoiced</Text>
            <Text className="text-ink font-medium">{formatMoney(totals.invoiced, currency)}</Text>
          </View>
          <View className="flex-row justify-between mb-1">
            <Text className="text-muted">Paid</Text>
            <Text className="text-ink font-medium">{formatMoney(totals.paid, currency)}</Text>
          </View>
          <View className="flex-row justify-between pt-2 border-t border-slate-100">
            <Text className="text-ink font-bold">Balance Due</Text>
            <Text className="text-ink font-bold">{formatMoney(totals.balance, currency)}</Text>
          </View>
        </View>

        <View className="bg-white rounded-md border border-slate-100">
          {rows.length === 0 ? (
            <Text className="text-center text-muted p-6">No transactions</Text>
          ) : (
            rows.map((r, i) => (
              <View key={r.id} className={`px-4 py-3 ${i > 0 ? 'border-t border-slate-100' : ''}`}>
                <View className="flex-row justify-between">
                  <Text className="text-ink font-semibold">{r.type === 'Opening Balance' ? r.type : r.reference}</Text>
                  <Text className="text-muted">{r.date}</Text>
                </View>
                <View className="flex-row justify-between mt-1">
                  <Text className="text-muted">
                    {r.type === 'Invoice' ? `Invoiced ${formatMoney(r.debit)}` : r.type === 'Payment' ? `Paid ${formatMoney(r.credit)}` : ''}
                  </Text>
                  <Text className="text-ink">Balance {formatMoney(r.balance)}</Text>
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default CustomerStatement;
