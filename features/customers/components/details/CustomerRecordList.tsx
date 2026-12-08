import React from 'react';
import { View, Text, Pressable, FlatList, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import useCustomerRecords from '@/features/customers/hooks/details/useCustomerRecords';
import { colors } from '@/lib/colors';
import type { CustomerRecordType } from '@/features/customers/types/props';

const CustomerRecordList: React.FC<{ customerId: number | string; type: CustomerRecordType }> = ({ customerId, type }) => {
  const router = useRouter();
  const { rows, loading } = useCustomerRecords(customerId, type);

  if (loading) {
    return (
      <View className="py-16 items-center">
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <FlatList
      data={rows}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => router.push({ pathname: item.path as any, params: { id: String(item.id) } })}
          className="p-4 mb-3 border-b border-slate-100 flex-row justify-between items-center"
        >
          <View className="flex-1 pr-3">
            <Text className="text-xl text-primary font-bold" numberOfLines={1}>{item.title}</Text>
            <Text className="text-muted text-base mt-2">{item.subtitle}</Text>
          </View>
          <View className="items-end">
            <Text className="text-ink text-xl font-bold">{item.amount}</Text>
            <Text className="text-base mt-1 font-medium text-muted">{item.status}</Text>
          </View>
        </Pressable>
      )}
      ListEmptyComponent={<Text className="text-center text-icon mt-10">No {type.toLowerCase()} records found</Text>}
    />
  );
};

export default CustomerRecordList;
