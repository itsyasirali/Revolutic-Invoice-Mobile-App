import React, { useMemo, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Print from 'expo-print';
import axios from '@/lib/api';
import useQuotePreviewData from '@/features/quotes/hooks/preview/useQuotePreviewData';
import savePDFToDevice from '@/lib/native/fileSystem/savePDFToDevice';
import { renderPrint } from '@/features/templates/helpers/render';
import quoteToInvoiceDocument from '@/features/quotes/helpers/quoteDocument/quoteToInvoiceDocument';
import quoteTemplate from '@/features/quotes/helpers/quoteDocument/quoteTemplate';
import DownloadPopIn from '@/components/ui/DownloadPopIn';
import { colors } from '@/lib/colors';
import PreviewTemplatePicker from '@/features/templates/components/PreviewTemplatePicker';
import DocumentPreview from '@/features/templates/components/DocumentPreview';

const QuotePreview = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams();
  const quoteId = Array.isArray(id) ? id[0] : id;

  const { quote, template, loading } = useQuotePreviewData(quoteId as string);
  const [done, setDone] = useState(false);
  const [picked, setPicked] = useState<any>(null);
  const selectTemplate = async (next: any, chosen: boolean) => {
    setPicked(next);
    // Only a draft quote can be changed; for others the choice applies to this preview and PDF
    if (chosen && quote.status === 'Draft') {
      try {
        await axios.put(`/api/quotes/${quote.id}`, { templateId: next.id });
      } catch (e: any) {
        Alert.alert('Error', e?.response?.data?.message || 'Failed to save the template');
      }
    }
  };
  const [fileName, setFileName] = useState('');

  const print = useMemo(
    () => (quote ? renderPrint(quoteToInvoiceDocument(quote), quoteTemplate(picked ?? template)) : null),
    [quote, template, picked]
  );
  const html = print?.html ?? '';

  const handlePDF = async () => {
    try {
      const { uri } = await Print.printToFileAsync(print ?? { html });
      const name = `Quote-${quote.quoteNumber || 'preview'}.pdf`;
      if (await savePDFToDevice(uri, name)) {
        setFileName(name);
        setDone(true);
      }
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'Failed to generate PDF.');
    }
  };

  const handleSend = () =>
    router.push({ pathname: '/quotes/email' as any, params: { id: String(quote.id), record: JSON.stringify(quote) } });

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

  const canSend = ['Draft', 'Sent', 'Viewed'].includes(quote.status);

  return (
    <View className="flex-1 bg-slate-100">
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

      <View className="flex-row gap-3 p-4 bg-slate-100" style={{ paddingBottom: insets.bottom + 12 }}>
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
