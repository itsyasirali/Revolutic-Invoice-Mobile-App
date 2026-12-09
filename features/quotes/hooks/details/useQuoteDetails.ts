import axios from '@/lib/api';
import useConvertToInvoice from '@/features/invoices/hooks/form/useConvertToInvoice';
import { useState } from 'react';
import { Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import useQuoteActions from '@/features/quotes/hooks/actions/useQuoteActions';
import useRecord from '@/hooks/common/data/useRecord';
import * as Print from 'expo-print';
import savePDFToDevice from '@/lib/native/fileSystem/savePDFToDevice';
import buildQuotePrint from '@/features/quotes/helpers/quoteDocument/buildQuotePrint';
import confirmDelete from '@/lib/utils/confirmDelete';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';
import type { Quote } from '@/features/quotes/types/models';

const useQuoteDetails = () => {
  const router = useRouter();
  const { postQuoteAction, cloneQuote, deleteQuote } = useQuoteActions();
  const { id, record } = useLocalSearchParams();
  const { payload, loading, reload } = useRecord<{ quote?: Quote }>('/api/quotes', id, record, 'quote');
  const [showEdit, setShowEdit] = useState(false);
  const [saved, setSaved] = useState(false);
  const [savedName, setSavedName] = useState('');
  const quote = payload?.quote;

  const handleBack = () => (router.canGoBack() ? router.back() : router.replace('/quotes'));

  const run = async (fn: () => Promise<void>, fallback: string) => {
    try {
      await fn();
    } catch (e) {
      Alert.alert('Error', getErrorMessage(e, fallback));
    }
  };

  const transition = (path: string, label: string) =>
    run(async () => {
      if (!quote) return;
      await postQuoteAction(quote.id, path);
      await reload();
    }, `Could not mark quote ${label}`);

  const handleSend = () =>
    quote && router.push({ pathname: '/quotes/email', params: { id: String(quote.id), record: JSON.stringify(quote) } });

  const handleDownload = () =>
    run(async () => {
      if (!quote) return;
      const { uri } = await Print.printToFileAsync(await buildQuotePrint(quote));
      const name = `Quote-${quote.quoteNumber}.pdf`;
      if (await savePDFToDevice(uri, name)) {
        setSavedName(name);
        setSaved(true);
      }
    }, 'Failed to download quote');

  const handlePreview = () =>
    quote && router.push({ pathname: '/quotes/preview', params: { id: String(quote.id) } });

  const { conversion, startConversion, closeConversion } = useConvertToInvoice();
  const handleConvert = () => quote && startConversion(`/api/quotes/${quote.id}/convert`);

  const handleCreateProject = async () => {
    if (!quote) return;
    try {
      const res = await axios.post(`/api/quotes/${quote.id}/project`);
      await reload();
      router.push({ pathname: '/projects/[id]', params: { id: String(res.data.project.id) } });
    } catch (e) {
      Alert.alert('Error', getErrorMessage(e, 'Failed to create the project'));
    }
  };

  const handleClone = () =>
    run(async () => {
      if (!quote) return;
      const res = await cloneQuote(quote.id);
      const clone = res.data?.quote;
      if (clone?.id) router.replace({ pathname: '/quotes/[id]', params: { id: String(clone.id) } });
    }, 'Failed to clone quote');

  const handleDelete = () =>
    confirmDelete({
      onConfirm: () =>
        run(async () => {
          if (!quote) return;
          await deleteQuote(quote.id);
          handleBack();
        }, 'Delete failed'),
    });

  return { loading, reload, showEdit, setShowEdit, saved, setSaved, savedName, quote, handleBack, transition, handleSend, handleDownload, handlePreview, handleConvert, handleClone, handleCreateProject, handleDelete, conversion, closeConversion };
};

export default useQuoteDetails;
