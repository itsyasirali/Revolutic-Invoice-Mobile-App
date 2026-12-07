import React from 'react';
import { View, Text, Pressable, ScrollView, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import InputField from '@/components/ui/InputField';
import useCustomerStatementEmail from '@/features/customers/hooks/statement/useCustomerStatementEmail';
import { colors } from '@/lib/colors';

/** Email composer for a customer statement: recipients, subject and message (the PDF is always attached). */
const CustomerStatementEmail = () => {
  const insets = useSafeAreaInsets();
  const { router, statement, loading, to, setTo, newTo, setNewTo, cc, setCc, bcc, setBcc, subject, setSubject, message, setMessage, sending, addTo, send } =
    useCustomerStatementEmail();

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 pb-3 border-b border-gray-200" style={{ paddingTop: insets.top + 8 }}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="arrow-back" size={24} color={colors.black} />
        </Pressable>
        <Text className="text-xl font-bold">Email Statement</Text>
        <Pressable onPress={send} disabled={sending || !statement.hasData} hitSlop={8} className={statement.hasData ? '' : 'opacity-40'}>
          {sending ? <ActivityIndicator size="small" color={colors.primary} /> : <Text className="text-primary font-bold text-base">Send</Text>}
        </Pressable>
      </View>

      <ScrollView className="flex-1 bg-slate-100" keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <View className="bg-white rounded-md border border-slate-100 p-4 mb-4">
          <Text className="text-sm font-semibold mb-2 text-ink">To</Text>
          <View className="flex-row flex-wrap mb-2">
            {to.map((e) => (
              <View key={e} className="flex-row items-center bg-primary/10 rounded-full pl-3 pr-2 py-1.5 mr-2 mb-2">
                <Text className="text-primary text-sm">{e}</Text>
                <Pressable onPress={() => setTo((p) => p.filter((x) => x !== e))} hitSlop={6} className="ml-1">
                  <Ionicons name="close-circle" size={16} color={colors.primary} />
                </Pressable>
              </View>
            ))}
          </View>
          <InputField
            value={newTo}
            onChangeText={setNewTo}
            placeholder="Add email address"
            keyboardType="email-address"
            autoCapitalize="none"
            onSubmitEditing={addTo}
            containerStyle="mb-2"
            rightIcon={
              <Pressable onPress={addTo} hitSlop={8}>
                <Ionicons name="add-circle" size={24} color={colors.primary} />
              </Pressable>
            }
          />
          <InputField label="Cc" value={cc} onChangeText={setCc} placeholder="Comma separated" keyboardType="email-address" autoCapitalize="none" />
          <InputField label="Bcc" value={bcc} onChangeText={setBcc} placeholder="Comma separated" keyboardType="email-address" autoCapitalize="none" containerStyle="mb-0" />
        </View>

        <View className="bg-white rounded-md border border-slate-100 p-4 mb-4">
          <InputField label="Subject" value={subject} onChangeText={setSubject} placeholder="Subject" />
          <InputField
            label="Message"
            value={message}
            onChangeText={setMessage}
            placeholder="Write your message"
            multiline
            numberOfLines={8}
            inputStyle="text-ink text-base flex-1 h-48"
            textAlignVertical="top"
            containerStyle="mb-0"
          />
        </View>

        <View className="bg-white rounded-md border border-slate-100 p-4 flex-row items-center">
          <Ionicons name="document-attach-outline" size={20} color={colors.muted} />
          <Text className="ml-2 text-ink flex-1">Statement PDF attached ({statement.periodLabel})</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default CustomerStatementEmail;
