import React from "react";
import { View, Text, Pressable, ActivityIndicator, SafeAreaView } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import useInvoicePreview from "@/features/invoices/hooks/preview/useInvoicePreview";
import DownloadPopIn from "@/components/ui/DownloadPopIn";
import { colors } from '@/lib/colors';
import PreviewTemplatePicker from '@/features/templates/components/PreviewTemplatePicker';
import DocumentPreview from '@/features/templates/components/DocumentPreview';

const PreviewScreen = () => {
  const {
    displayInvoice,
    selectTemplate,
    fetching,
    isSaving,
    invoiceHTML,
    handleGeneratePDF,
    handleSendEmail,
    handleSaveDraft,
    handleGoBack,
    handleCloseDownloadPopIn,
    downloadSuccess,
    downloadFileName
  } = useInvoicePreview();

  if (fetching && !displayInvoice) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!displayInvoice) {
    return (
      <View className="flex-1 justify-center items-center bg-white p-4">
        <Text className="text-danger text-lg">Invoice not found or failed to load.</Text>
        <Pressable onPress={handleGoBack} className="mt-4 bg-gray-200 p-3 rounded-lg">
          <Text>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-100">
      {/* Header */}
      <View className="bg-white px-4 py-3 pt-12 border-b border-slate-200 flex-row justify-between items-center shadow-sm z-10">
        <Pressable onPress={handleGoBack}>
          <Ionicons name="arrow-back" size={24} color={colors.black} />
        </Pressable>
        <Text className="font-bold text-lg text-ink">Preview</Text>
        <Pressable onPress={handleSaveDraft} disabled={isSaving}>
          <Text className="text-primary font-bold">{isSaving ? 'Saving...' : 'Save'}</Text>
        </Pressable>
      </View>

      <PreviewTemplatePicker templateId={displayInvoice.templateId} onChange={selectTemplate} />

      <View className="flex-1 bg-slate-100 relative pb-24">
        <View className="flex-1">
          <DocumentPreview html={invoiceHTML} />
        </View>
      </View>

      {/* Footer Actions */}
      <View className="absolute mb-2 bottom-0 left-0 right-0 p-4 flex-row gap-3">
        <Pressable
          onPress={handleGeneratePDF}
          className="flex-1 bg-white border border-line py-3 rounded-md items-center flex-row justify-center"
        >
          <Ionicons name="share-outline" size={20} color={colors.slate[700]} />
          <Text className="font-bold text-slate-700 ml-2">PDF</Text>
        </Pressable>

        <Pressable
          onPress={handleSendEmail}
          disabled={isSaving}
          className="flex-[2] py-3 rounded-xl items-center flex-row justify-center bg-primary"
        >
          {isSaving ? <ActivityIndicator color="white" /> : <Ionicons name="mail" size={20} color="white" />}
          <Text className="font-bold text-white ml-2">{isSaving ? "Saving..." : "Send Invoice"}</Text>
        </Pressable>
      </View>
      <DownloadPopIn
        visible={downloadSuccess}
        fileName={downloadFileName}
        onHide={handleCloseDownloadPopIn}
      />
    </SafeAreaView>
  );
};

export default PreviewScreen;

