import KeyboardLift from '@/components/ui/KeyboardLift';
import { View, Text, Pressable, ScrollView, ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import InputField from '@/components/ui/InputField';
import ListPageHeader from '@/components/ui/ListPageHeader';
import { colors as palette } from '@/lib/colors';
import type { RecordListProps } from '@/types/components/records';

/** Same layout as the Customers list: header, search, filter tabs, card list. */
function RecordList<T>(p: RecordListProps<T>) {
  return (
    <View className="flex-1 bg-white">
      <ListPageHeader title={p.title} onAddPress={p.onAdd} menu={p.menu} />

      <View className="px-4 py-3 bg-white">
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
        <View className="bg-white border-b border-slate-200 w-full">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
          >
            {p.filters.map((tab) => {
              const active = p.filter === tab.key;
              return (
                <Pressable
                  key={tab.key}
                  onPress={() => p.onFilter?.(tab.key)}
                  className={`px-5 py-2.5 mr-2 rounded-md border ${active ? 'bg-primary border-primary' : 'bg-white border-slate-200'}`}
                >
                  <Text className={`font-semibold ${active ? 'text-white' : 'text-slate-600'}`}>{tab.label}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      )}

      {p.header}

      <View className="flex-1 bg-white">
        {p.loading && p.data.length === 0 ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color={palette.primary} />
          </View>
        ) : (
          <KeyboardLift>
            <FlatList
              keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag"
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
