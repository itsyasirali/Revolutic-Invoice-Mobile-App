import KeyboardLift from '@/components/ui/KeyboardLift';
import Tabs from '@/components/ui/Tabs';
import { View, Text, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import InputField from '@/components/ui/InputField';
import ListPageHeader from '@/components/ui/ListPageHeader';
import { colors as palette } from '@/lib/colors';
import type { RecordListProps } from '@/types/components/records';

/** Same layout as the Customers list: header, search, filter tabs, card list. */
function RecordList<T>(p: RecordListProps<T>) {
  return (
    <View className="flex-1 bg-background">
      <ListPageHeader title={p.title} onAddPress={p.onAdd} menu={p.menu} />

      <View className="px-4 py-3 bg-background">
        <InputField
          label=""
          placeholder={p.searchPlaceholder}
          value={p.search}
          onChangeText={p.onSearch}
          containerStyle="mb-0"
          inputStyle="bg-slate-50 text-ink text-base"
          leftIcon={<Ionicons name="search" size={20} color={palette.icon} />}
        />
      </View>

      {p.filters && (
        <Tabs tabs={p.filters} active={p.filter ?? ''} onChange={(key) => p.onFilter?.(key)} />
      )}

      {p.header}

      <View className="flex-1 bg-background">
        {p.loading && p.data.length === 0 ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color={palette.primary} />
          </View>
        ) : (
          <KeyboardLift>
            <FlatList
              keyboardShouldPersistTaps="handled"
              data={p.data}
              keyExtractor={p.keyOf}
              contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
              refreshControl={
                <RefreshControl refreshing={p.refreshing} onRefresh={p.onRefresh} tintColor={palette.primary} colors={[palette.primary]} />
              }
              ListEmptyComponent={
                <View className="py-8 items-center">
                  <MaterialIcons name={p.emptyIcon} size={48} color={palette.icon} />
                  <Text className="text-center text-lg mt-2 text-muted">{p.emptyText}</Text>
                </View>
              }
              renderItem={({ item }) => p.renderItem(item)}
            />
          </KeyboardLift>
        )}
      </View>
      {p.children}
    </View>
  );
}

export default RecordList;
