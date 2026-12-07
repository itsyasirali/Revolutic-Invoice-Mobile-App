import React from 'react';
import { View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import InputField from '@/components/ui/InputField';
import StandardButton from '@/components/ui/StandardButton';
import formatPhone from '@/features/organization/helpers/formatPhone';
import useOrganizationContact from '@/features/organization/hooks/form/useOrganizationContact';

const OrganizationContactForm = ({ onBack }: { onBack: () => void }) => {
  const insets = useSafeAreaInsets();
  const form = useOrganizationContact();

  return (
    <KeyboardAwareScrollView
      className="flex-1 bg-slate-100"
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ padding: 20, paddingTop: insets.top + 24, paddingBottom: insets.bottom + 32 }}
    >
      <Text className="text-ink text-2xl font-bold mb-1">Need more organizations?</Text>
      <Text className="text-icon text-xs mb-5">
        You can create up to 2 organizations. Send us your request and we will contact you.
      </Text>

      {!!form.error && <Text className="text-danger text-xs mb-3">{form.error}</Text>}

      {form.sent ? (
        <Text className="text-ink text-sm mb-5">Your request has been sent. We will contact you soon.</Text>
      ) : (
        <View>
          <InputField label="Name *" value={form.name} onChangeText={form.setName} placeholder="Enter your name" />
          <InputField label="Phone Number *" value={form.phone} onChangeText={(text) => form.setPhone(formatPhone(text))} placeholder="Enter your phone number" keyboardType="phone-pad" />
          <InputField label="Organizations Required *" value={form.organizationCount} onChangeText={(text) => form.setOrganizationCount(text.replace(/\D/g, '').slice(0, 3))} placeholder="Enter number of organizations" keyboardType="number-pad" />
          <InputField label="Message *" value={form.message} onChangeText={form.setMessage} placeholder="Tell us why you need more organizations" multiline />
          <StandardButton onPress={form.handleSubmit} title="Send Request" loading={form.loading} className="mb-3" />
        </View>
      )}

      <StandardButton onPress={onBack} title="Go Back" />
    </KeyboardAwareScrollView>
  );
};

export default OrganizationContactForm;
