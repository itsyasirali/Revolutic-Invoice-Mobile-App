import React from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import useItemTransactions from '@/features/items/hooks/details/useItemTransactions';
import formatMoney from '@/lib/utils/money/formatMoney';
import formatDate from '@/lib/utils/money/formatDate';
import { colors } from '@/lib/colors';
import type { ItemTransactionsProps } from '@/features/items/types/props';

const ItemTransactions: React.FC<ItemTransactionsProps> = ({ itemId }) => {
  const router = useRouter();
  const { rows, loading } = useItemTransactions(itemId);

  return (
    <View>
      {loading && (
        <View className="py-16 items-center">
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      )}
      {!loading && rows.length === 0 && (
        <Text className="py-16 text-center text-sm text-muted">
          This item is not used in any invoice or quote yet.
        </Text>
      )}
      {!loading && rows.length > 0 && (
        <View className="bg-white rounded-md shadow-sm border border-slate-100 overflow-hidden">
          {rows.map((t) => (
            <Pressable
              key={t.key}
              onPress={() =>
                router.push({
                  pathname: (t.type === 'Invoice' ? '/invoices/[id]' : '/quotes/[id]') as any,
                  params: { id: String(t.id) },
                })
              }
              className="p-4 border-b border-slate-100"
            >
              <View className="flex-row justify-between items-center">
                <Text className="text-base font-semibold text-primary">{t.number}</Text>
                <Text className="text-base font-semibold text-ink">
                  {t.currency} {formatMoney(t.amount)}
                </Text>
              </View>
              <Text className="text-sm text-muted mt-1">
                {t.type} • {formatDate(t.date)} • {t.customer}
              </Text>
              <View className="flex-row justify-between mt-1">
                <Text className="text-sm text-muted">
                  {t.quantity} × {formatMoney(t.rate)}
                </Text>
                <Text className="text-sm text-muted">{t.status}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
};

export default ItemTransactions;
