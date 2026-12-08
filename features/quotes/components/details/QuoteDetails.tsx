import CommentsCard from '@/components/records/CommentsCard';
import getStatusStyle from '@/features/invoices/helpers/invoiceStatus/getStatusStyle';
import { View, Text } from 'react-native';
import formatMoney from '@/lib/utils/money/formatMoney';
import formatDate from '@/lib/utils/money/formatDate';
import StandardModal from '@/components/ui/StandardModal';
import RecordDetails from '@/components/records/RecordDetails';
import type { DetailAction } from '@/types/components/records';
import QuoteForm from '@/features/quotes/components/form/QuoteForm';
import DownloadPopIn from '@/components/ui/DownloadPopIn';
import ConvertInvoiceModal from '@/features/invoices/components/form/ConvertInvoiceModal';
import useQuoteDetails from '@/features/quotes/hooks/details/useQuoteDetails';

const QuoteDetails = () => {
  const { loading, reload, showEdit, setShowEdit, saved, setSaved, savedName, quote, handleBack, transition, handleSend, handleDownload, handlePreview, handleConvert, handleClone, handleCreateProject, handleDelete, conversion, closeConversion } = useQuoteDetails();

  if (!loading && !quote) return null;
  const status: string = quote?.status || '';
  const customerName = quote?.customer?.customerName || quote?.customer?.companyName || '';

  const actions: DetailAction[] = [{ label: 'Preview', icon: 'visibility', onPress: handlePreview },
    { label: 'Download PDF', icon: 'file-download', onPress: handleDownload },
  ];
  if (['Draft', 'Sent', 'Viewed'].includes(status)) actions.push({ label: 'Send by Email', icon: 'mail-outline', onPress: handleSend });
  if (['Sent', 'Viewed'].includes(status)) {
    actions.push({ label: 'Mark as Accepted', icon: 'check-circle-outline', onPress: () => transition('accept', 'accepted') });
    actions.push({ label: 'Mark as Declined', icon: 'cancel', onPress: () => transition('decline', 'declined') });
  }
  if (['Draft', 'Sent', 'Viewed', 'Accepted'].includes(status) && !quote?.convertedInvoiceId) actions.push({ label: 'Convert to Invoice', icon: 'receipt', onPress: handleConvert });
  if (['Sent', 'Viewed', 'Accepted', 'Converted'].includes(status) && !quote?.projectId) actions.push({ label: 'Create Project', icon: 'work-outline', onPress: handleCreateProject });
  actions.push({ label: 'Clone Quote', icon: 'content-copy', onPress: handleClone });
  actions.push({ label: 'Delete', icon: 'delete-outline', danger: true, onPress: handleDelete });

  const items: any[] = quote?.items ?? [];

  return (
    <RecordDetails
      title={quote?.quoteNumber || ''}
      loading={loading}
      onBack={handleBack}
      onEdit={status === 'Converted' ? undefined : () => setShowEdit(true)}
      actions={actions}
      stats={[
        { label: 'Total', value: formatMoney(quote?.total, quote?.currency) },
        { label: 'Expires', value: formatDate(quote?.expiryDate) },
      ]}
      icon="document-text-outline"
      name={customerName || quote?.quoteNumber || ''}
      badge={quote ? { label: status, ...getStatusStyle(status) } : undefined}
      description={quote?.notes}
      extra={
        <>
        {items.length > 0 ? (
          <View className="bg-white rounded-md shadow-sm mb-4 border border-slate-200 p-4">
            <Text className="text-lg font-semibold text-ink mb-2">Items</Text>
            {items.map((it, i) => (
              <View key={it.id ?? i} className="flex-row justify-between py-2 border-b border-slate-50">
                <View className="flex-1 pr-2">
                  <Text className="text-ink text-base">{it.name}</Text>
                  <Text className="text-icon text-xs">
                    {Number(it.quantity)} × {formatMoney(it.rate)}
                  </Text>
                </View>
                <Text className="text-ink font-semibold">{formatMoney(it.amount, quote?.currency)}</Text>
              </View>
            ))}
          </View>
        ) : null}
        {!!quote?.id && <CommentsCard entityType="quote" entityId={quote.id} />}
        </>
      }
      rows={[
        { label: 'Quote Number', value: quote?.quoteNumber },
        { label: 'Customer', value: customerName },
        { label: 'Quote Date', value: formatDate(quote?.quoteDate) },
        { label: 'Expiry Date', value: formatDate(quote?.expiryDate) },
        { label: 'Reference', value: quote?.referenceNumber },
        { label: 'Subtotal', value: formatMoney(quote?.subTotal, quote?.currency) },
        { label: `Discount (${quote?.discountPercent ?? 0}%)`, value: formatMoney(quote?.discount, quote?.currency) },
        { label: `Tax (${quote?.taxPercent ?? 0}%)`, value: formatMoney(quote?.tax, quote?.currency) },
        ...(Number(quote?.shipping) > 0 ? [{ label: 'Shipping', value: formatMoney(quote?.shipping, quote?.currency) }] : []),
        { label: 'Total', value: formatMoney(quote?.total, quote?.currency) },
        { label: 'Terms', value: quote?.terms },
        { label: 'Invoice', value: quote?.convertedInvoice?.invoiceNumber },
      ]}
      modals={
        <>
        <ConvertInvoiceModal conversion={conversion} onClose={closeConversion} onCreated={reload} />
        <DownloadPopIn visible={saved} fileName={savedName} onHide={() => setSaved(false)} />
        <StandardModal visible={showEdit} onClose={() => setShowEdit(false)}>
          <QuoteForm
            quote={quote}
            onCancel={() => setShowEdit(false)}
            onSuccess={() => {
              setShowEdit(false);
              reload();
            }}
          />
        </StandardModal>
        </>
      }
    />
  );
};

export default QuoteDetails;
