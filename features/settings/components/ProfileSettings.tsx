import KeyboardScrollView from '@/components/ui/KeyboardScrollView';
import React from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useProfileSettingsForm from '@/features/settings/hooks/useProfileSettingsForm';
import InputField from '@/components/ui/InputField';
import StandardButton from '@/components/ui/StandardButton';
import Avatar from '@/components/ui/Avatar/Avatar';
import useAvatarUpload from '@/features/settings/hooks/useAvatarUpload';
import { colors } from '@/lib/colors';

const ProfileSettings: React.FC = () => {
  const {
    user,
    loading,
    saving,
    name,
    setName,
    email,
    setEmail,
    insets,
    handleBack,
    handleSave,
  } = useProfileSettingsForm();
  const { uploading, pickAndUpload } = useAvatarUpload();

  return (
    <View className="flex-1 bg-white">
      <View
        className="flex-row items-center px-4 pb-2"
        style={{ paddingTop: insets.top + 12 }}
      >
        <Pressable
          onPress={handleBack}
          className="w-9 h-9 rounded-full items-center justify-center active:bg-slate-100 -ml-2"
        >
          <Ionicons name="arrow-back" size={22} color={colors.ink} />
        </Pressable>
        <Text className="text-xl font-bold text-ink ml-2">Profile Information</Text>
      </View>

      {loading && !user ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <KeyboardScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
          {/* Profile picture: tap to choose a photo from the phone */}
          <View className="items-center mb-6">
            <Pressable onPress={pickAndUpload} disabled={uploading} className="active:opacity-80">
              <Avatar image={user?.image} name={name || user?.name || user?.email || 'U'} size={104} />
              <View className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-primary border-2 border-white items-center justify-center">
                {uploading ? <ActivityIndicator size="small" color={colors.white} /> : <Ionicons name="camera" size={17} color={colors.white} />}
              </View>
            </Pressable>
            <Pressable onPress={pickAndUpload} disabled={uploading} className="mt-3">
              <Text className="text-primary font-semibold text-sm">{uploading ? 'Uploading...' : user?.image ? 'Change photo' : 'Upload photo'}</Text>
            </Pressable>
          </View>

          <InputField
            label="Full Name"
            value={name}
            onChangeText={setName}
            placeholder="Enter your full name"
            autoCapitalize="words"
          />

          <InputField
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            editable={false}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <StandardButton
            onPress={handleSave}
            title="Save Changes"
            loading={saving}
            className="mt-2 mb-8"
          />
        </KeyboardScrollView>
      )}
    </View>
  );
};

export default ProfileSettings;
