import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import InputField from '@/components/ui/InputField';
import Otp from '@/features/auth/components/Otp';
import type { FormProps } from '@/features/auth/types';
import { ICON } from '@/features/auth/helpers/constants';
import { colors } from '@/lib/colors';

const Signup = ({ form }: FormProps) => {
  const {
    step, name, email, password, confirmPassword, showPassword, showConfirm,
    loading, googleLoading, busy,
    setName, setEmail, setPassword, setConfirmPassword,
    togglePasswordVisibility, toggleConfirmVisibility, switchToLogin,
    handleSubmit, handleGoogle,
  } = form;

  if (step === 'otp') return <Otp form={form} />;

  return (
    <>
      <InputField
        label="Full Name"
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
        autoCapitalize="words"
        leftIcon={<Ionicons name="person-outline" size={18} color={ICON} />}
        containerStyle="mb-4"
      />

      <InputField
        label="Email"
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        leftIcon={<Ionicons name="mail-outline" size={18} color={ICON} />}
        containerStyle="mb-4"
      />

      <InputField
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={!showPassword}
        leftIcon={<Ionicons name="lock-closed-outline" size={18} color={ICON} />}
        rightIcon={
          <Pressable onPress={togglePasswordVisibility} hitSlop={8}>
            <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={18} color={ICON} />
          </Pressable>
        }
        containerStyle="mb-2"
      />

      <InputField
        label="Confirm Password"
        placeholder="Confirm your password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry={!showConfirm}
        leftIcon={<Ionicons name="lock-closed-outline" size={18} color={ICON} />}
        rightIcon={
          <Pressable onPress={toggleConfirmVisibility} hitSlop={8}>
            <Ionicons name={showConfirm ? 'eye-off-outline' : 'eye-outline'} size={18} color={ICON} />
          </Pressable>
        }
        containerStyle="mt-2 mb-6"
      />

      <Pressable
        onPress={handleSubmit}
        disabled={busy}
        className={`h-14 rounded-md bg-primary items-center justify-center shadow-sm active:bg-primary/90 ${busy ? 'opacity-70' : ''}`}
      >
        {loading ? (
          <ActivityIndicator color={colors.white} />
        ) : (
          <Text className="text-white font-bold text-base tracking-wide">Create Account</Text>
        )}
      </Pressable>

      <View className="flex-row items-center my-6">
        <View className="flex-1 h-[1px] bg-slate-200" />
        <Text className="mx-4 text-icon text-xs uppercase tracking-wider">or</Text>
        <View className="flex-1 h-[1px] bg-slate-200" />
      </View>

      <Pressable
        onPress={handleGoogle}
        disabled={busy}
        className={`h-14 flex-row items-center justify-center rounded-md border border-slate-200 bg-white active:bg-slate-50 ${googleLoading ? 'opacity-60' : ''}`}
      >
        {googleLoading ? (
          <ActivityIndicator size="small" color={colors.google} />
        ) : (
          <Ionicons name="logo-google" size={20} color={colors.google} />
        )}
        <Text className="font-semibold text-slate-700 text-base ml-3">Continue with Google</Text>
      </Pressable>

      <View className="flex-row justify-center mt-6">
        <Text className="text-muted text-sm">Already have an account? </Text>
        <Pressable onPress={switchToLogin} hitSlop={6}>
          <Text className="text-primary font-bold text-sm">Login</Text>
        </Pressable>
      </View>
    </>
  );
};

export default Signup;
