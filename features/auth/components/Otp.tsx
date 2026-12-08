import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import InputField from '@/components/ui/InputField';
import type { FormProps } from '@/features/auth/types';
import { ICON } from '@/features/auth/helpers/constants';
import { colors } from '@/lib/colors';

const Otp = ({ form }: FormProps) => {
  const { email, otp, changeOtp, busy, loading, resendIn, handleVerifyOtp, handleResendOtp, backToForm } = form;

  return (
    <>
      <Text className="text-ink text-lg font-bold mb-1">Enter verification code</Text>
      <Text className="text-muted text-sm mb-5">We sent a 6-digit code to {email.trim()}. It expires in 5 minutes.</Text>
      <InputField
        label="Verification code"
        placeholder="Enter 6-digit code"
        value={otp}
        onChangeText={changeOtp}
        keyboardType="number-pad"
        maxLength={6}
        autoFocus
        textContentType="oneTimeCode"
        autoComplete="one-time-code"
        leftIcon={<Ionicons name="keypad-outline" size={18} color={ICON} />}
        containerStyle="mb-6"
      />
      <Pressable
        onPress={handleVerifyOtp}
        disabled={busy}
        className={`h-14 rounded-md bg-primary items-center justify-center ${busy ? 'opacity-70' : ''}`}
      >
        {loading ? <ActivityIndicator color={colors.white} /> : <Text className="text-white font-bold text-base">Verify & Continue</Text>}
      </Pressable>
      <View className="flex-row justify-center mt-6">
        <Text className="text-muted text-sm">{"Didn't get it? "}</Text>
        <Pressable onPress={handleResendOtp} disabled={busy || resendIn > 0} hitSlop={6}>
          <Text className={`font-bold text-sm ${resendIn > 0 ? 'text-icon' : 'text-primary'}`}>
            {resendIn > 0 ? `Resend in ${resendIn}s` : 'Resend code'}
          </Text>
        </Pressable>
      </View>
      <Pressable onPress={backToForm} className="items-center mt-4" hitSlop={6}>
        <Text className="text-muted text-sm">Back</Text>
      </Pressable>
    </>
  );
};

export default Otp;
