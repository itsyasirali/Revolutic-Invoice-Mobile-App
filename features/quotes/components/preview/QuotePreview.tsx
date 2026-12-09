import React from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DownloadPopIn from '@/components/ui/DownloadPopIn';
import { colors } from '@/lib/colors';
import PreviewTemplatePicker from '@/features/templates/components/PreviewTemplatePicker';
import DocumentPreview from '@/features/templates/components/DocumentPreview';
import useQuotePreviewScreen from '@/features/quotes/hooks/preview/useQuotePreviewScreen';

const QuotePreview = () => {
  const { router, insets, quote, loading, done, setDone, selectTemplate, fileName, html, handlePDF, handleSend } = useQuotePreviewScreen();

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!quote) {
    return (
      <View className="flex-1 justify-center items-center bg-white p-4">
        <Text className="text-danger text-lg">Quote not found or failed to load.</Text>
        <Pressable onPress={() => router.back()} className="mt-4 bg-gray-200 p-3 rounded-lg">
          <Text>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const canSend = ['Draft', 'Sent', 'Viewed'].includes(quote.status ?? '');

  return (
    <View className="flex-1 bg-white">
      <View className="bg-white px-4 pb-3 border-b border-slate-200 flex-row justify-between items-center" style={{ paddingTop: insets.top + 8 }}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="arrow-back" size={24} color={colors.black} />
        </Pressable>
        <Text className="font-bold text-lg text-ink">{quote.quoteNumber}</Text>
        <View className="w-6" />
      </View>

      <PreviewTemplatePicker templateId={quote.templateId} onChange={selectTemplate} />

      <View className="flex-1">
        <DocumentPreview html={html} />
      </View>

      <View className="flex-row gap-3 p-4 bg-white" style={{ paddingBottom: insets.bottom + 12 }}>
        <Pressable onPress={handlePDF} className="flex-1 bg-white border border-line py-3 rounded-md items-center flex-row justify-center">
          <Ionicons name="share-outline" size={20} color={colors.slate[700]} />
          <Text className="font-bold text-slate-700 ml-2">PDF</Text>
        </Pressable>
        {canSend && (
          <Pressable onPress={handleSend} className="flex-[2] py-3 rounded-md items-center flex-row justify-center bg-primary">
            <Ionicons name="mail" size={20} color="white" />
            <Text className="font-bold text-white ml-2">Send Quote</Text>
          </Pressable>
        )}
      </View>
      <DownloadPopIn visible={done} fileName={fileName} onHide={() => setDone(false)} />
    </View>
  );
};

export default QuotePreview;
