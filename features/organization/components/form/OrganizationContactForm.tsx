import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import InputField from '@/components/ui/InputField';
import StandardButton from '@/components/ui/StandardButton';
import formatPhone from '@/features/organization/helpers/formatPhone';
import maxOrganizationsPerUser from '@/features/organization/helpers/maxOrganizationsPerUser';
import useOrganizationContact from '@/features/organization/hooks/form/useOrganizationContact';

const OrganizationContactForm = ({ onBack }: { onBack: () => void }) => {
  const insets = useSafeAreaInsets();
  const form = useOrganizationContact();

  return (
    <View className="flex-1 bg-slate-100">
      <View className="flex-row justify-between items-center px-4 py-3.5 border-b border-gray-100 bg-white">
        <Pressable onPress={onBack} disabled={form.loading}>
          <Text className="text-slate-600 font-medium text-base">Cancel</Text>
        </Pressable>
        <Text className="text-lg font-bold text-ink">Contact Us</Text>
        {form.sent ? (
          <View className="w-12" />
        ) : (
          <Pressable onPress={form.handleSubmit} disabled={form.loading}>
            <Text className={`font-semibold text-base ${form.loading ? 'text-icon' : 'text-primary'}`}>
              {form.loading ? 'Sending...' : 'Send'}
            </Text>
          </Pressable>
        )}
      </View>

      <KeyboardAwareScrollView
        className="flex-1 bg-slate-100"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 20, paddingBottom: insets.bottom + 32 }}
      >
        <Text className="text-ink text-xl font-bold mb-1">Need more organizations?</Text>
        <Text className="text-icon text-xs mb-5">
          You can create up to {maxOrganizationsPerUser} organizations. Send us your request and we will contact you.
        </Text>

        {!!form.error && <Text className="text-danger text-xs mb-3">{form.error}</Text>}

        {form.sent ? (
          <View className="p-3 rounded-md bg-green-50 border border-green-200 mb-5">
            <Text className="text-success text-sm font-medium">
              Your request has been sent. We will contact you soon.
            </Text>
          </View>
        ) : (
          <View>
            <InputField label="Name *" value={form.name} onChangeText={form.setName} placeholder="Enter your name" />
            <InputField label="Phone Number *" value={form.phone} onChangeText={(text) => form.setPhone(formatPhone(text))} placeholder="Enter your phone number" keyboardType="phone-pad" />
            <InputField label="Organizations Required *" value={form.organizationCount} onChangeText={(text) => form.setOrganizationCount(text.replace(/\D/g, '').slice(0, 3))} placeholder="Enter number of organizations" keyboardType="number-pad" />
            <InputField label="Message *" value={form.message} onChangeText={form.setMessage} placeholder="Tell us about your businesses and why you need more organizations" multiline />
          </View>
        )}

        <StandardButton onPress={onBack} title="Back to Organizations" variant="outline" />
      </KeyboardAwareScrollView>
    </View>
  );
};

export default OrganizationContactForm;
