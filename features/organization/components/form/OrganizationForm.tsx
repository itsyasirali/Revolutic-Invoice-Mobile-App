import KeyboardScrollView from '@/components/ui/KeyboardScrollView';
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import useOrganizationForm from '@/features/organization/hooks/form/useOrganizationForm';
import OrganizationFields from '@/features/organization/components/form/OrganizationFields';
import { colors } from '@/lib/colors';
import type { OrganizationFormProps } from '@/features/organization/types/props';


const OrganizationForm: React.FC<OrganizationFormProps> = ({
  onCancel,
  onSuccess,
  organization,
}) => {
  const insets = useSafeAreaInsets();
  const form = useOrganizationForm(onCancel, onSuccess, organization);
  const { loading, error, handleSubmit, isEditing } = form;

  return (
    <View className="flex-1 bg-white">
      {/* ── Modal Header (matches CustomerForm pattern) ── */}
      <View className="flex-row justify-between items-center px-4 py-3.5 border-b border-gray-100">
        <Pressable onPress={onCancel} disabled={loading}>
          <Text className="text-slate-600 font-medium text-base">Cancel</Text>
        </Pressable>
        <Text className="text-lg font-bold text-ink">
          {isEditing ? 'Edit Organization' : 'New Organization'}
        </Text>
        <Pressable onPress={handleSubmit} disabled={loading}>
          <Text
            className={`font-semibold text-base ${
              loading ? 'text-icon' : 'text-primary'
            }`}
          >
            {loading ? (isEditing ? 'Updating...' : 'Creating...') : isEditing ? 'Update' : 'Create'}
          </Text>
        </Pressable>
      </View>

      {/* ── Form Body ── */}
      <KeyboardScrollView
        className="flex-1 bg-white"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
      >
        <View className="px-5 pt-5 gap-5">
          {/* Greeting banner */}
          <View className="bg-primary/5 border border-primary/15 rounded-md p-4">
            <Text className="text-[16px] font-bold text-slate-900 tracking-tight">
              {isEditing ? 'Edit Organization' : 'Create a New Organization'}
            </Text>
            <Text className="text-xs text-muted mt-1">
              Set up a separate business profile, currency, and address for this workspace.
            </Text>
          </View>

          {/* Error Banner */}
          {error ? (
            <View className="bg-red-50 border border-red-200 rounded-md p-3.5 flex-row items-center gap-2.5">
              <Ionicons name="alert-circle" size={18} color={colors.dangerDark} />
              <Text className="text-red-700 text-xs flex-1 font-medium">
                {error}
              </Text>
            </View>
          ) : null}

          <OrganizationFields form={form} />

        </View>
      </KeyboardScrollView>

    </View>
  );
};

export default OrganizationForm;
