import KeyboardScrollView from '@/components/ui/KeyboardScrollView';
import sanitizePhoneInput from '@/lib/utils/sanitizePhoneInput';
import React from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { Customer } from "@/features/customers/types/customer";
import { MaterialIcons, Ionicons } from "@expo/vector-icons";
import CustomerDocumentsField from "@/features/customers/components/form/CustomerDocumentsField";
import useCustomerForm from "@/features/customers/hooks/form/useCustomerForm";
import InputField from "@/components/ui/InputField";
import StandardButton from "@/components/ui/StandardButton";
import SearchableDropdown from "@/components/ui/SearchableDropdown";
import { colors } from '@/lib/colors';
import type { CustomerFormProps } from '@/features/customers/types/props';


const CustomerForm: React.FC<CustomerFormProps> = ({ customer, onCancel, onSaveSuccess }) => {
  const {
    isEditing,
    customerType,
    companyName,
    customerName,
    currency,
    address,
    remarks,
    contacts,
    contactFirstName,
    contactLastName,
    contactEmail,
    contactPhone,
    loading,
    currencyOptions,
    savedDocs,
    setSavedDocs,
    newDocs,
    setNewDocs,

    setCompanyName,
    setCustomerName,
    setAddress,
    setRemarks,
    setContactFirstName,
    setContactLastName,
    setContactEmail,
    setContactPhone,

    handleSelectBusiness,
    handleSelectIndividual,
    handleCurrencySelect,
    addContact,
    removeContact,
    handleSubmit,
  } = useCustomerForm(customer, onSaveSuccess || onCancel);


  return (
    <View className="flex-1 bg-white">
      {/* Pinned Header */}
      <View className="flex-row justify-between items-center px-4 py-5 border-b border-slate-200 bg-white z-10">
        <Pressable onPress={onCancel}>
          <Text className="text-primary font-semibold text-base">Cancel</Text>
        </Pressable>
        <Text className="font-bold text-lg text-ink">
          {isEditing ? "Edit Customer" : "Add Customer"}
        </Text>
        <Pressable onPress={handleSubmit} disabled={loading}>
          <Text
            className={`font-semibold text-base ${loading ? "text-icon" : "text-primary"}`}
          >
            {isEditing ? (loading ? "Updating..." : "Update") : loading ? "Creating..." : "Create"}
          </Text>
        </Pressable>
      </View>

      <KeyboardScrollView
        className="flex-1 bg-white"
        contentContainerStyle={{ paddingBottom: 32 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="px-4 py-6">
        {/* Customer Type */}
        <View className="mb-6">
          <Text className="text-sm font-semibold mb-3 text-ink">
            Customer Type
          </Text>

          {isEditing ? (
            <View className="self-start flex-row items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <MaterialIcons
                name={customerType === "Business" ? "domain" : "person"}
                size={16}
                color={colors.primary}
              />
              <Text className="ml-2 font-semibold text-primary">
                {customerType}
              </Text>
              <MaterialIcons
                name="lock"
                size={14}
                color={colors.primary}
                style={{ marginLeft: 6 }}
              />
            </View>
          ) : (
            <View className="flex-row">
              <Pressable
                className={`flex-1 p-3 rounded-md mr-2 border ${
                  customerType === "Business"
                    ? "bg-primary/10 border-primary"
                    : "bg-slate-50 border-slate-200"
                }`}
                onPress={handleSelectBusiness}
              >
                <Text
                  className={`text-center font-semibold ${
                    customerType === "Business"
                      ? "text-primary"
                      : "text-slate-600"
                  }`}
                >
                  Business
                </Text>
              </Pressable>
              <Pressable
                className={`flex-1 p-3 rounded-md ml-2 border ${
                  customerType === "Individual"
                    ? "bg-primary/10 border-primary"
                    : "bg-slate-50 border-slate-200"
                }`}
                onPress={handleSelectIndividual}
              >
                <Text
                  className={`text-center font-semibold ${
                    customerType === "Individual"
                      ? "text-primary"
                      : "text-slate-600"
                  }`}
                >
                  Individual
                </Text>
              </Pressable>
            </View>
          )}
        </View>

        <View className="rounded-md p-6 mb-6 bg-white border border-slate-200">
          <Text className="text-lg font-bold mb-4 text-ink">
            Basic Information
          </Text>

          {customerType === "Business" && (
            <InputField
              label="Company Name *"
              value={companyName}
              onChangeText={setCompanyName}
              placeholder="Enter company name"
            />
          )}

          <InputField
            label="Customer Name *"
            value={customerName}
            onChangeText={setCustomerName}
            placeholder="Enter customer name"
          />

          <InputField
            label="Address"
            value={address}
            onChangeText={setAddress}
            placeholder="Enter address"
          />

          <SearchableDropdown
            label="Currency"
            value={currency}
            options={currencyOptions}
            onSelect={(opt) => handleCurrencySelect(String(opt.value))}
            leftIcon={<Ionicons name="cash-outline" size={18} color={colors.primary} />}
            containerStyle="mb-4"
          />


          {/* Remarks */}
          <View className="mb-4">
            <Text className="text-sm font-semibold mb-2 text-ink">
              Remarks (Internal)
            </Text>
            <TextInput
              className="p-3 rounded-md border bg-slate-50 border-slate-200 text-ink h-20 text-top"
              value={remarks}
              onChangeText={setRemarks}
              placeholder="Enter remarks"
              placeholderTextColor={colors.icon}
              multiline
              blurOnSubmit={false}
            />
          </View>
        </View>

        {/* Contacts */}
        <View className="rounded-md p-3 mb-6 bg-white border border-slate-200">
          <Text className="text-lg font-bold mb-4 text-ink">
            Contacts
          </Text>

          <View className="mb-4">
            <View className="mb-3">
              <InputField
                label=""
                value={contactFirstName}
                onChangeText={setContactFirstName}
                placeholder="Enter first name"
                containerStyle="mb-0"
              />
            </View>

            <View className="mb-3">
              <InputField
                label=""
                value={contactLastName}
                onChangeText={setContactLastName}
                placeholder="Enter last name"
                containerStyle="mb-0"
              />
            </View>

            <View className="mb-3">
              <InputField
                label=""
                value={contactEmail}
                onChangeText={setContactEmail}
                placeholder="Enter email address"
                keyboardType="email-address" autoCapitalize="none"
                containerStyle="mb-0"
              />
            </View>

            <View className="mb-3">
              <InputField
                label=""
                value={contactPhone}
                onChangeText={(text) => setContactPhone(sanitizePhoneInput(text))}
                placeholder="Enter phone number"
                keyboardType="phone-pad"
                containerStyle="mb-0"
              />
            </View>

            <StandardButton title="Add Contact" onPress={addContact} />
          </View>

          {/* Existing Contacts */}
          {contacts.map((contact, index) => (
            <View
              key={index}
              className="flex-row items-center justify-between p-3 mb-2 rounded-xl bg-slate-50"
            >
              <View className="flex-1">
                <Text className="font-semibold text-ink">
                  {contact.firstName} {contact.lastName}
                </Text>
                <Text className="text-sm text-muted">
                  {contact.email} • {contact.contact}
                </Text>
              </View>
              <Pressable onPress={() => removeContact(index)} className="p-2">
                <MaterialIcons name="delete" size={20} color={colors.icon} />
              </Pressable>
            </View>
          ))}
        </View>

        <CustomerDocumentsField saved={savedDocs} added={newDocs} onSaved={setSavedDocs} onAdded={setNewDocs} />
      </View>
      </KeyboardScrollView>
    </View>
  );
};

export default CustomerForm;
