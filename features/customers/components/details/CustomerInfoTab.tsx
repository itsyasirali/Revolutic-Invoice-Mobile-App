import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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
    const contacts = (customerData.contacts ?? []).filter((contact) =>
        contact.firstName?.trim() || contact.lastName?.trim() || contact.email?.trim() || contact.contact?.trim()
    );
    const email =
        firstContact?.email?.trim() ||
        contacts.find((contact) => contact.email?.trim())?.email?.trim() ||
        customerData.email?.trim();
    const phone =
        firstContact?.contact?.trim() ||
        contacts.find((contact) => contact.contact?.trim())?.contact?.trim() ||
        customerData.phone?.trim();

    return (
        <ScrollView className="flex-1 bg-white" contentContainerStyle={{ paddingBottom: 24 }}>
            {/* Profile Card */}
            <View className="bg-white p-4 border-b border-slate-200">
                <View className="flex-row items-center mb-1">
                    <Ionicons name="person-outline" size={20} color={colors.muted} />
                    <Text className="ml-2 text-2xl font-normal text-ink">
                        {customerData.customerName || customerData.companyName}
                    </Text>
                    <View className="ml-2 px-3 py-1.5 border border-line rounded">
                        <Text className="text-base text-muted font-bold">{currency}</Text>
                    </View>
                </View>
                {email ? <Text className="ml-7 mt-2 text-base text-muted">{email}</Text> : null}

                {(phone || email) ? (
                    <View className="flex-row justify-around pt-4">
                        {phone ? (
                            <Pressable className="items-center" onPress={() => handleCall(phone)}>
                                <View className="w-10 h-10 bg-primary/10 rounded-full items-center justify-center mb-1">
                                    <Ionicons name="call-outline" size={20} color={colors.primary} />
                                </View>
                                <Text className="text-sm text-primary font-medium">Call</Text>
                            </Pressable>
                        ) : null}
                        {email ? (
                            <Pressable className="items-center" onPress={() => handleEmail(email)}>
                                <View className="w-10 h-10 bg-primary/10 rounded-full items-center justify-center mb-1">
                                    <Ionicons name="mail-outline" size={20} color={colors.primary} />
                                </View>
                                <Text className="text-sm text-primary font-medium">Email</Text>
                            </Pressable>
                        ) : null}
                    </View>
                ) : null}
            </View>

            {/* Accordion: More Information */}
            <View className="bg-white border-b border-slate-200 overflow-hidden">
                <Pressable
                    onPress={() => setExpandMoreInfo(!expandMoreInfo)}
                    className="flex-row justify-between items-center p-4 bg-white"
                >
                    <View className="flex-row items-center">
                        <Ionicons name="grid-outline" size={20} color={colors.slate[600]} />
                        <Text className="ml-3 text-lg font-semibold text-ink">More Information</Text>
                    </View>
                    <Ionicons name={expandMoreInfo ? "chevron-up" : "chevron-down"} size={22} color={colors.muted} />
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
            {contacts.length > 0 ? (
                <View className="bg-white border-b border-slate-200 overflow-hidden">
                    <Pressable
                        onPress={() => setExpandContacts(!expandContacts)}
                        className="flex-row justify-between items-center p-4 bg-white"
                    >
                        <View className="flex-row items-center">
                            <Ionicons name="people-outline" size={20} color={colors.slate[600]} />
                            <Text className="ml-3 text-lg font-semibold text-ink">Contact Persons ({contacts.length})</Text>
                        </View>
                        <Ionicons name={expandContacts ? "chevron-up" : "chevron-down"} size={22} color={colors.muted} />
                    </Pressable>
                    {expandContacts && (
                        <View className="bg-white">
                            {contacts.map((contact, idx) => {
                                const name = [contact.firstName, contact.lastName].filter(Boolean).join(' ');
                                const contactEmail = contact.email?.trim();
                                const contactPhone = contact.contact?.trim();
                                return (
                                    <View key={idx} className="p-4 border-t border-slate-100">
                                        {name ? <Text className="text-base font-bold text-ink">{name}</Text> : null}
                                        {contactEmail ? <Text className="text-muted text-base">{contactEmail}</Text> : null}
                                        {contactPhone ? <Text className="text-muted text-base">{contactPhone}</Text> : null}
                                    </View>
                                );
                            })}
                        </View>
                    )}
                </View>
            ) : null}
            {footer}
        </ScrollView>
    );
};

export default CustomerInfoTab;
