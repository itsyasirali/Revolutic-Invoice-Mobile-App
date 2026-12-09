import KeyboardScrollView from '@/components/ui/KeyboardScrollView';
import DetailPageHeader from '@/components/ui/DetailPageHeader';
import React from 'react';
import { View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useChangePasswordForm from '@/features/settings/hooks/useChangePasswordForm';
import InputField from '@/components/ui/InputField';
import StandardButton from '@/components/ui/StandardButton';
import { colors } from '@/lib/colors';

const ChangePassword: React.FC = () => {
  const {
    currentPassword,
    setCurrentPassword,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    showCurrent,
    showNew,
    toggleShowCurrent,
    toggleShowNew,
    saving,
    handleBack,
    handleSave,
  } = useChangePasswordForm();

  return (
    <View className="flex-1 bg-white">
      <DetailPageHeader title="Change Password" onBack={handleBack} />

      <KeyboardScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
        <InputField
          label="Current Password"
          value={currentPassword}
          onChangeText={setCurrentPassword}
          placeholder="Enter current password"
          secureTextEntry={!showCurrent}
          rightIcon={
            <Pressable onPress={toggleShowCurrent}>
              <Ionicons name={showCurrent ? 'eye-off-outline' : 'eye-outline'} size={20} color={colors.gray[400]} />
            </Pressable>
          }
        />

        <InputField
          label="New Password"
          value={newPassword}
          onChangeText={setNewPassword}
          placeholder="Enter new password"
          secureTextEntry={!showNew}
          rightIcon={
            <Pressable onPress={toggleShowNew}>
              <Ionicons name={showNew ? 'eye-off-outline' : 'eye-outline'} size={20} color={colors.gray[400]} />
            </Pressable>
          }
        />

        <InputField
          label="Confirm New Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="Re-enter new password"
          secureTextEntry={!showNew}
        />

        <StandardButton
          onPress={handleSave}
          title="Update Password"
          loading={saving}
          className="mt-2 mb-8"
        />
      </KeyboardScrollView>
    </View>
  );
};

export default ChangePassword;
