import { useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Print from 'expo-print';
import useQuoteTemplateChoice from '@/features/quotes/hooks/preview/useQuoteTemplateChoice';
import useQuotePreviewData from '@/features/quotes/hooks/preview/useQuotePreviewData';
import savePDFToDevice from '@/lib/native/fileSystem/savePDFToDevice';
import { renderPrint } from '@/features/templates/helpers/render';
import quoteToInvoiceDocument from '@/features/quotes/helpers/quoteDocument/quoteToInvoiceDocument';
import quoteTemplate from '@/features/quotes/helpers/quoteDocument/quoteTemplate';
import type { Template } from '@/features/templates/types/template/template';

/** Quote preview data, PDF export and sending */
const useQuotePreviewScreen = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams();
  const quoteId = Array.isArray(id) ? id[0] : id;

  const { quote, template, loading } = useQuotePreviewData(quoteId as string);
  const [done, setDone] = useState(false);
  const { picked, selectTemplate } = useQuoteTemplateChoice<Template>(quote);
  const [fileName, setFileName] = useState('');

  const print = useMemo(
    () => (quote ? renderPrint(quoteToInvoiceDocument(quote), quoteTemplate(picked ?? template)) : null),
    [quote, template, picked],
  );
  const html = print?.html ?? '';

  const handlePDF = async () => {
    if (!quote) return;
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
    quote &&
    router.push({ pathname: '/quotes/email', params: { id: String(quote.id), record: JSON.stringify(quote) } });

  return { router, insets, quote, loading, done, setDone, selectTemplate, fileName, html, handlePDF, handleSend };
};

export default useQuotePreviewScreen;
