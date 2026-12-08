import KeyboardScrollView from '@/components/ui/KeyboardScrollView';
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import type { FormShellProps } from '@/types/components/records';

/** Pinned Cancel / Title / Save header + scrolling body, same as ItemForm. */
const FormShell: React.FC<FormShellProps> = ({ title, saving, isEditing, onCancel, onSave, error, children }) => (
  <View className="flex-1 bg-slate-100">
    <View className="flex-row justify-between items-center px-4 py-5 border-b border-slate-200 bg-white z-10">
      <Pressable onPress={onCancel}>
        <Text className="text-primary font-semibold text-base">Cancel</Text>
      </Pressable>
      <Text className="font-bold text-lg text-ink">{title}</Text>
      <Pressable onPress={onSave} disabled={saving}>
        <Text className={`font-semibold text-base ${saving ? 'text-icon' : 'text-primary'}`}>
          {isEditing ? (saving ? 'Updating...' : 'Update') : saving ? 'Creating...' : 'Create'}
        </Text>
      </Pressable>
    </View>
    <KeyboardScrollView
      className="flex-1 bg-slate-100"
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ paddingBottom: 32 }}
    >
      <View className="px-4 py-6">
        {!!error && (
          <View className="bg-red-50 border border-red-200 rounded-md p-3 mb-4">
            <Text className="text-red-700 text-sm">{error}</Text>
          </View>
        )}
        {children}
      </View>
    </KeyboardScrollView>
  </View>
);

export default FormShell;
