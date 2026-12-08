import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import InputField from '@/components/ui/InputField';
import type { FormProps } from '@/features/auth/types';
import { ICON } from '@/features/auth/helpers/constants';
import { colors } from '@/lib/colors';

const Forgot = ({ form }: FormProps) => {
  const { email, setEmail, busy, loading, handleForgotPassword, backToForm } = form;

  return (
    <>
      <Text className="text-ink text-lg font-bold mb-1">Forgot your password?</Text>
      <Text className="text-muted text-sm mb-5">Enter your account email and we will send you a link to choose a new password.</Text>
      <InputField
        label="Email"
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoFocus
        leftIcon={<Ionicons name="mail-outline" size={18} color={ICON} />}
        containerStyle="mb-6"
      />
      <Pressable
        onPress={handleForgotPassword}
        disabled={busy}
        className={`h-14 rounded-md bg-primary items-center justify-center ${busy ? 'opacity-70' : ''}`}
      >
        {loading ? <ActivityIndicator color={colors.white} /> : <Text className="text-white font-bold text-base">Send reset link</Text>}
      </Pressable>
      <Pressable onPress={backToForm} className="items-center mt-6" hitSlop={6}>
        <Text className="text-primary font-bold text-sm">Back to login</Text>
      </Pressable>
    </>
  );
};

export default Forgot;
