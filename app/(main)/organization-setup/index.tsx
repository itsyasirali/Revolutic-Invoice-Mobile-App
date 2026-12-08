import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  BackHandler,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import OrganizationFields from '@/features/organization/components/form/OrganizationFields';
import useOrganizationSetup from '@/features/organization/hooks/form/useOrganizationSetup';
import { colors } from '@/lib/colors';
import OrganizationContactForm from '@/features/organization/components/form/OrganizationContactForm';



const OrganizationSetupScreen = () => {
  const insets = useSafeAreaInsets();

  const form = useOrganizationSetup();
  const { loading, error, isAddingNewOrg, limitReached, handleSubmit, handleBack } = form;

  // First-time setup has no screen behind it: hardware back asks to exit the app.
  // The login token stays saved, so the next launch opens straight on this screen.
  useEffect(() => {
    if (isAddingNewOrg) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      Alert.alert('Exit app', 'Do you want to exit the app?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'OK', onPress: () => BackHandler.exitApp() },
      ]);
      return true;
    });
    return () => sub.remove();
  }, [isAddingNewOrg]);

  if (limitReached) return <OrganizationContactForm onBack={handleBack} />;


  return (
    <View className="flex-1 bg-white">
      {/* ── Header ── */}
      <View
        className="px-4 pb-2 flex-row items-center"
        style={{ paddingTop: insets.top + 12 }}
      >
        <View className="flex-row items-center gap-3">
          {isAddingNewOrg && (
            <TouchableOpacity
              onPress={handleBack}
              className="w-9 h-9 rounded-full items-center justify-center active:bg-slate-200 -ml-2"
              hitSlop={8}
            >
              <Ionicons name="arrow-back" size={22} color={colors.ink} />
            </TouchableOpacity>
          )}
          {/* Logo badge */}
          <View className="w-9 h-9 rounded-md bg-primary items-center justify-center">
            <Text className="text-white font-extrabold text-base">IS</Text>
          </View>
          <View>
            <Text className="text-[11px] font-medium text-icon uppercase tracking-wide">InvoiceSmarty</Text>
            <Text className="text-[14px] font-bold text-ink leading-tight">
              {isAddingNewOrg ? 'New Organization' : 'Organization Setup'}
            </Text>
          </View>
        </View>

      </View>

      {/* ── Form Body ── */}
      <KeyboardAwareScrollView
        className="flex-1"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        bottomOffset={24}
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
      >
          <View className="px-5 pt-6 gap-5">

            {/* ── Greeting ── */}
            <View className="gap-1">
              <Text className="text-ink text-2xl font-bold tracking-tight">
                {isAddingNewOrg ? 'Create a New Organization' : 'Welcome aboard!'}
              </Text>
              <Text className="text-icon text-xs font-normal">
                {isAddingNewOrg
                  ? 'Set up a separate business profile, currency, and address for this workspace.'
                  : 'Enter your organization details to get started with InvoiceSmarty.'}
              </Text>
            </View>

            {/* ── Error ── */}
            {error && (
              <View className="p-3.5 rounded-md bg-red-50 border border-red-200 flex-row items-start gap-2.5">
                <Ionicons name="alert-circle" size={16} color={colors.danger} style={{ marginTop: 1 }} />
                <Text className="text-danger-dark text-xs font-medium flex-1">{error}</Text>
              </View>
            )}

            <OrganizationFields form={form} autoFocus />

            {/* ── Divider ── */}
            <View className="border-t border-slate-200" />

            {/* ── Note Section ── */}
            <View className="gap-2">
              <Text className="text-sm font-bold text-ink">Note:</Text>
              <Text className="text-xs text-icon leading-relaxed">
                • You can update these preferences from Settings anytime.{'\n'}
                • Default preferences will be applied for:
              </Text>
              <View className="flex-row flex-wrap gap-x-4 gap-y-2 pl-2 pt-1">
                {['Email Templates', 'Template Customizations', 'Payment Modes'].map((tag) => (
                  <View key={tag} className="flex-row items-center gap-1">
                    <Ionicons name="star" size={12} color={colors.warning} />
                    <Text className="text-xs font-medium text-ink">{tag}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* ── Divider ── */}
            <View className="border-t border-slate-200" />

            {/* ── Action Buttons ── */}
            <View className="gap-3 pb-2">
              <TouchableOpacity
                onPress={handleSubmit}
                disabled={loading}
                className="h-12 rounded-md bg-primary items-center justify-center flex-row gap-2 shadow-sm active:bg-primary/90 disabled:opacity-60"
              >
                {loading ? (
                  <ActivityIndicator size="small" color="white" />
                ) : (
                  <Text className="text-white text-sm font-bold">
                    Create Organization
                  </Text>
                )}
              </TouchableOpacity>

            </View>

          </View>
      </KeyboardAwareScrollView>

    </View>
  );
};

export default OrganizationSetupScreen;
