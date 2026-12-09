import KeyboardScrollView from '@/components/ui/KeyboardScrollView';
import React from 'react';
import { View, Text, Pressable, ScrollView, SafeAreaView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import usePaymentEmail from '@/features/payments/hooks/email/usePaymentEmail';
import InputField from '@/components/ui/InputField';
import StandardModal from '@/components/ui/StandardModal';
import StandardButton from '@/components/ui/StandardButton';
import { colors } from '@/lib/colors';

const PaymentEmailCompose = () => {
    const params = useLocalSearchParams();
    const { paymentId, paymentData } = params;

    const {
        payment,
        loading,
        sending,
        emailData,
        availableEmails,
        showRecipientModal,
        newEmailInput,
        setNewEmailInput,
        openEmailSelector,
        closeRecipientModal,
        handleAddCustomEmail,
        handleAddEmailFromList,
        handleGoBack,
        handleSend,
        removeEmail,
        updateSubject,
        updateMessage,
    } = usePaymentEmail(paymentId as string, Array.isArray(paymentData) ? paymentData[0] : paymentData);

    if (loading) {
        return (
            <SafeAreaView className="flex-1 bg-white justify-center items-center">
                <ActivityIndicator size="large" color={colors.primary} />
            </SafeAreaView>
        );
    }

    if (!payment) {
        return (
            <SafeAreaView className="flex-1 bg-white justify-center items-center">
                <Text className="text-danger text-lg">Payment not found</Text>
                <StandardButton
                    title="Go Back"
                    onPress={handleGoBack}
                    variant="secondary"
                    className="mt-4"
                />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View style={{ flex: 1 }}>
                <View className="flex-row items-center justify-between px-4 pt-8 py-3 border-b border-slate-200 bg-white">
                    <Pressable onPress={handleGoBack}>
                        <Ionicons name="arrow-back" size={24} color={colors.ink} />
                    </Pressable>
                    <Text className="text-xl font-bold text-ink">Email Receipt</Text>
                    <Pressable onPress={handleSend} disabled={sending}>
                        {sending ? <ActivityIndicator size="small" color={colors.primary} /> : <Ionicons name="send" size={24} color={colors.primary} />}
                    </Pressable>
                </View>

                <KeyboardScrollView className="flex-1 bg-white" contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}>
                    {/* To Recipients */}
                    <View className="border-b border-gray-100 px-4 py-3">
                        <View className="flex-row items-start justify-between">
                            <Text className="text-muted mt-2 font-medium w-8">To</Text>
                            <View className="flex-1 flex-row flex-wrap mx-2">
                                {emailData.to.map((email, idx) => (
                                    <View key={idx} className="bg-primary/10 border border-primary/20 px-3 py-1 rounded-full mr-2 mb-1 flex-row items-center">
                                        <Text className="text-primary text-sm">{email}</Text>
                                        <Pressable onPress={() => removeEmail('to', idx)} className="ml-2">
                                            <Ionicons name="close-circle" size={16} color={colors.teal[700]} />
                                        </Pressable>
                                    </View>
                                ))}
                            </View>
                            <Pressable onPress={() => openEmailSelector('to')} className="bg-primary/10 p-2 rounded-full">
                                <Ionicons name="add" size={20} color={colors.primary} />
                            </Pressable>
                        </View>
                    </View>

                    {/* Subject */}
                    <View className="px-4 py-2 border-b border-gray-100">
                        <InputField
                            label="Subject"
                            value={emailData.subject}
                            onChangeText={updateSubject}
                            containerStyle="mb-0"
                            inputStyle="text-ink font-medium text-base flex-1"
                        />
                    </View>

                    {/* Message */}
                    <View className="px-4 py-2">
                        <InputField
                            label="Message"
                            value={emailData.message}
                            onChangeText={updateMessage}
                            multiline
                            numberOfLines={10}
                            containerStyle="mb-2"
                            inputStyle="text-ink text-base flex-1 min-h-[200px] text-top"
                            placeholder="Enter your message here..."
                        />
                    </View>

                    {/* Attachment Badge */}
                    <View className="px-4 pb-4">
                        <View className="flex-row items-center py-2 bg-slate-50 px-3 rounded-md border border-slate-100 self-start">
                            <Ionicons name="document-text" size={20} color={colors.danger} />
                            <Text className="text-slate-700 ml-2 font-medium">Payment-Receipt.pdf</Text>
                        </View>
                    </View>
                </KeyboardScrollView>

                {/* Email Selector Modal */}
                <StandardModal
                    visible={showRecipientModal}
                    onClose={closeRecipientModal}
                >
                    <View className="flex-1 p-6">
                        <View className="flex-row items-center justify-between mb-6">
                            <Text className="text-xl font-bold text-ink">Add Email</Text>
                            <Pressable onPress={closeRecipientModal}>
                                <Ionicons name="close" size={24} color={colors.ink} />
                            </Pressable>
                        </View>

                        {/* Custom Email Input */}
                        <View className="mb-6">
                            <InputField
                                placeholder="Enter email address"
                                value={newEmailInput}
                                onChangeText={setNewEmailInput}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                containerStyle="mb-4"
                            />
                            <StandardButton
                                title="Add Email"
                                onPress={handleAddCustomEmail}
                            />
                        </View>

                        {/* Available Emails */}
                        {availableEmails.length > 0 && (
                            <View className="flex-1">
                                <Text className="text-sm font-semibold text-muted mb-2 uppercase">Suggested Emails</Text>
                                <ScrollView
                                    className="flex-1"
                                    showsVerticalScrollIndicator={true}
                                >
                                    {availableEmails.map((email, idx) => (
                                        <Pressable
                                            key={idx}
                                            onPress={() => handleAddEmailFromList(email)}
                                            className="border-b border-gray-100 py-3.5 px-2 active:bg-slate-50 rounded-md"
                                        >
                                            <Text className="text-slate-700 text-base">{email}</Text>
                                        </Pressable>
                                    ))}
                                </ScrollView>
                            </View>
                        )}
                    </View>
                </StandardModal>
            </View>
        </SafeAreaView>
    );
};

export default PaymentEmailCompose;
