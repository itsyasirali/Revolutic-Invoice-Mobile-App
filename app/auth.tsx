import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StatusBar, View } from 'react-native';
import useAuthForm from '@/features/auth/hooks/forms/useAuthForm';
import { BRAND } from '@/features/auth/helpers/constants';
import Header from '@/features/auth/components/Header';
import Login from '@/features/auth/components/Login';
import Signup from '@/features/auth/components/Signup';
import Forgot from '@/features/auth/components/Forgot';
import ForgotSent from '@/features/auth/components/ForgotSent';

const Auth = () => {
  const form = useAuthForm();
  const { step, insets, isKeyboardVisible, isSignup } = form;

  return (
    <View className="flex-1 bg-primary">
      <StatusBar barStyle="light-content" backgroundColor={BRAND} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1, paddingBottom: isKeyboardVisible ? 280 : 0 }}
        >
          <Header form={form} />

          {/* Form sheet */}
          <View className="flex-1 bg-white rounded-t-3xl px-6 pt-7" style={{ paddingBottom: insets.bottom + 24 }}>
            {step === 'forgot' ? (
              <Forgot form={form} />
            ) : step === 'forgotSent' ? (
              <ForgotSent form={form} />
            ) : isSignup ? (
              <Signup form={form} />
            ) : (
              <Login form={form} />
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default Auth;
