import KeyboardScrollView from '@/components/ui/KeyboardScrollView';
import sanitizeAmount from '@/lib/utils/money/sanitizeAmount';
import React from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { Item } from "@/features/items/types/items";
import useItemForm from "@/features/items/hooks/form/useItemForm";
import InputField from "@/components/ui/InputField";
import { ITEM_TYPES } from '@/features/items/helpers/constants';
import type { ItemFormProps } from '@/features/items/types/props';


const ItemForm: React.FC<ItemFormProps> = ({
  item,
  onCancel,
  onSuccess,
  onSaveSuccess,
}) => {
  const {
    isEditing,
    type,
    name,
    description,
    unit,
    sellingPrice,
    loading,
    units,

    setType,
    setName,
    setDescription,
    setUnit,
    setSellingPrice,

    handleSubmit,
  } = useItemForm(item, onSaveSuccess || onSuccess || onCancel);

  return (
    <View className="flex-1 bg-white">
      {/* Pinned Header */}
      <View
        className="flex-row justify-between items-center px-4 py-5 border-b border-slate-200 bg-white z-10"
      >
        <Pressable onPress={onCancel}>
          <Text className="text-primary font-semibold text-base">Cancel</Text>
        </Pressable>
        <Text className="font-bold text-lg text-ink">
          {isEditing ? "Edit Item" : "Add Item"}
        </Text>
        <Pressable onPress={handleSubmit} disabled={loading}>
          <Text
            className={`font-semibold text-base ${loading ? "text-icon" : "text-primary"}`}
          >
            {isEditing ? (loading ? "Updating..." : "Update") : loading ? "Creating..." : "Create"}
          </Text>
        </Pressable>
      </View>

      <KeyboardScrollView
        className="flex-1 bg-white"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        <View className="px-4 py-6">
          {/* Item Type */}
          <View className="mb-5">
            <Text className="text-sm font-semibold mb-2 text-ink">Item Type</Text>
            <View className="flex-row">
              {ITEM_TYPES.map((t) => (
                <Pressable
                  key={t}
                  onPress={() => setType(t)}
                  className={`px-4 py-2.5 rounded-lg mr-2 border ${type === t ? "bg-primary border-primary" : "bg-white border-slate-200"}`}
                >
                  <Text className={`font-semibold ${type === t ? "text-white" : "text-slate-600"}`}>{t}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Item Name */}
          <InputField
            label="Item Name *"
            value={name}
            onChangeText={setName}
            placeholder="Enter item name"
          />

        {/* Description */}
        <InputField
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="Enter description"
          multiline
          numberOfLines={3}
          inputStyle="text-ink text-base flex-1 h-24"
          textAlignVertical="top"
        />

        {/* Unit Selection */}
        <View className="mb-5">
          <Text className="text-sm font-semibold mb-2 text-ink">
            Unit
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row">
              {units.map((u) => (
                <Pressable
                  key={u}
                  onPress={() => setUnit(u)}
                  className={`px-4 py-2.5 rounded-lg mr-2 border ${unit === u ? "bg-primary border-primary" : "bg-white border-slate-200"
                    }`}
                >
                  <Text
                    className={`font-semibold ${unit === u ? "text-white" : "text-slate-600"
                      }`}
                  >
                    {u}
                  </Text>
                </Pressable>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Selling Price */}
        <InputField
          label="Selling Price"
          value={sellingPrice}
          onChangeText={(text) => setSellingPrice(sanitizeAmount(text))}
          placeholder="Enter selling price"
          keyboardType="decimal-pad"
        />
      </View>
    </KeyboardScrollView>
  </View>
  );
};

export default ItemForm;
