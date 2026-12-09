import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { colors } from '@/lib/colors';
import type { CustomerInfoTabProps } from '@/features/customers/types/props';


const CustomerInfoTab: React.FC<CustomerInfoTabProps> = ({
    customerData,
    currency,
    firstContact,
    expandMoreInfo,
    setExpandMoreInfo,
    expandContacts,
    setExpandContacts,
    handleCall,
    handleEmail,
    footer,
}) => {
    return (
        <ScrollView className="flex-1 bg-background" contentContainerStyle={{ padding: 16 }}>
            {/* Profile Card */}
            <View className="bg-white p-4 rounded-md shadow-sm mb-4 border border-slate-200">
                <View className="flex-row items-center mb-1">
                    <Ionicons name="person-outline" size={20} color={colors.muted} />
                    <Text className="ml-2 text-2xl font-normal text-ink">
                        {customerData.customerName || customerData.companyName}
                    </Text>
                    <View className="ml-2 px-3 py-1.5 border border-line rounded">
                        <Text className="text-base text-muted font-bold">{currency}</Text>
                    </View>
                </View>
                <Text className="ml-7 mt-2 text-base text-muted">
                    {customerData.contacts?.[0]?.email || 'No email'}
                </Text>

                {/* Action Buttons - Using First Contact Info */}
                <View className="flex-row justify-around pt-4">
                    <Pressable className="items-center" onPress={() => handleCall(firstContact?.contact)}>
                        <View className="w-10 h-10 bg-primary/10 rounded-full items-center justify-center mb-1">
                            <MaterialIcons name="smartphone" size={20} color={colors.primary} />
                        </View>
                        <Text className="text-sm text-primary font-medium">Call</Text>
                    </Pressable>
                    <Pressable className="items-center" onPress={() => handleEmail(firstContact?.email)}>
                        <View className="w-10 h-10 bg-primary/10 rounded-full items-center justify-center mb-1">
                            <MaterialIcons name="email" size={20} color={colors.primary} />
                        </View>
                        <Text className="text-sm text-primary font-medium">Email</Text>
                    </Pressable>
                </View>
            </View>

            {/* Accordion: More Information */}
            <View className="bg-white rounded-md shadow-sm mb-4 border border-slate-200 overflow-hidden">
                <Pressable
                    onPress={() => setExpandMoreInfo(!expandMoreInfo)}
                    className="flex-row justify-between items-center p-4 bg-white"
                >
                    <View className="flex-row items-center">
                        <MaterialIcons name="grid-view" size={20} color={colors.slate[600]} />
                        <Text className="ml-3 text-lg font-semibold text-ink">More Information</Text>
                    </View>
                    <MaterialIcons name={expandMoreInfo ? "keyboard-arrow-up" : "keyboard-arrow-down"} size={24} color={colors.muted} />
                </Pressable>
                {expandMoreInfo && (
                    <View className="px-4 pb-4 bg-white">
                        <View className="flex-row py-2 border-b border-slate-50">
                            <Text className="text-muted text-base flex-1">Company Name</Text>
                            <Text className="text-ink text-base flex-1 text-right">{customerData.companyName || '-'}</Text>
                        </View>
                        <View className="flex-row py-2 border-b border-slate-50">
                            <Text className="text-muted flex-1">Website</Text>
                            <Text className="text-ink text-base flex-1 text-right">-</Text>
                        </View>
                        <View className="flex-row py-2">
                            <Text className="text-muted flex-1">Address</Text>
                            <Text className="text-ink text-base flex-1 text-right">{customerData.address || '-'}</Text>
                        </View>
                    </View>
                )}
            </View>

            {/* Accordion: Contact Persons */}
            <View className="bg-white rounded-md shadow-sm mb-4 border border-slate-200 overflow-hidden">
                <Pressable
                    onPress={() => setExpandContacts(!expandContacts)}
                    className="flex-row justify-between items-center p-4 bg-white"
                >
                    <View className="flex-row items-center">
                        <Ionicons name="person-outline" size={20} color={colors.slate[600]} />
                        <Text className="ml-3 text-lg font-semibold text-ink">Contact Persons ({customerData.contacts?.length || 0})</Text>
                    </View>
                    <MaterialIcons name={expandContacts ? "keyboard-arrow-up" : "keyboard-arrow-down"} size={24} color={colors.muted} />
                </Pressable>
                {expandContacts && (
                    <View className="bg-white">
                        {customerData.contacts?.map((contact, idx) => (
                            <View key={idx} className="p-4 border-t border-slate-100">
                                <Text className="text-base font-bold text-ink">{contact.firstName} {contact.lastName}</Text>
                                <Text className="text-muted text-base">{contact.email}</Text>
                                <Text className="text-muted text-base">{contact.contact}</Text>
                            </View>
                        ))}
                    </View>
                )}
            </View>
            {footer}
        </ScrollView>
    );
};

export default CustomerInfoTab;
