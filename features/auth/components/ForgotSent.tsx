import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { FormProps } from '@/features/auth/types';
import { BRAND } from '@/features/auth/helpers/constants';

const ForgotSent = ({ form }: FormProps) => {
  const { email, busy, resendIn, handleForgotPassword, backToForm } = form;

  return (
    <>
      <View className="items-center mb-4">
        <Ionicons name="mail-open-outline" size={48} color={BRAND} />
      </View>
      <Text className="text-ink text-lg font-bold text-center mb-2">Check your email</Text>
      <Text className="text-muted text-sm text-center mb-6">
        If an account exists for {email.trim()}, we sent a password reset link. Open it, choose a new password, then come back and log in. The link expires in 1 hour.
      </Text>
      <Pressable onPress={backToForm} className="h-14 rounded-md bg-primary items-center justify-center">
        <Text className="text-white font-bold text-base">Back to login</Text>
      </Pressable>
      <View className="flex-row justify-center mt-6">
        <Text className="text-muted text-sm">{"Didn't get it? "}</Text>
        <Pressable onPress={handleForgotPassword} disabled={busy || resendIn > 0} hitSlop={6}>
          <Text className={`font-bold text-sm ${resendIn > 0 ? 'text-icon' : 'text-primary'}`}>
            {resendIn > 0 ? `Resend in ${resendIn}s` : 'Resend link'}
          </Text>
        </Pressable>
      </View>
    </>
  );
};

export default ForgotSent;
