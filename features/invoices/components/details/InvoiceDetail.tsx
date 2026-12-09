import KeyboardLift from '@/components/ui/KeyboardLift';
import KeyboardScrollView from '@/components/ui/KeyboardScrollView';
import React, { useState } from "react";
import RenderHtml from "react-native-render-html";
import { View, Text, Pressable, Modal, ActivityIndicator } from "react-native";
import InvoiceForm from "@/features/invoices/components/form/InvoiceForm";
import useInvoiceDetails from "@/features/invoices/hooks/details/useInvoiceDetails";
import StandardModal from "@/components/ui/StandardModal";
import DownloadPopIn from "@/components/ui/DownloadPopIn";
import DetailPageHeader from "@/components/ui/DetailPageHeader";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from '@/lib/colors';
import CommentsCard from "@/components/records/CommentsCard";
import useWriteOff from "@/features/invoices/hooks/actions/useWriteOff";
import WriteOffModal from "@/features/invoices/components/details/WriteOffModal";
import type { RawInvoiceDoc, RawInvoiceLine } from '@/features/invoices/types/invoice/invoice';

const InvoiceDetail: React.FC = () => {
  const insets = useSafeAreaInsets();
  const {
    invoiceData,
    showEditForm,
    showMenu,
    statusStyle,
    customerName,
    customerInitial,
    customerEmail,
    handleSaveSuccess,
    handleDelete,
    onDownloadPress,
    downloadSuccess,
    downloadFileName,
    handleOpenEdit,
    handleCloseEdit,
    handleOpenMenu,
    handleCloseMenu,
    handleHideDownloadPopIn,
    handleNavigateBack,
    handleOpenEmail,
    handleOpenPreview,
    width,
    reload,
  } = useInvoiceDetails();
  const writeOff = useWriteOff(invoiceData, reload);
  // A new invoice pre-filled from this one; nothing is saved until Create is pressed
  const [clone, setClone] = useState<RawInvoiceDoc | null>(null);
  const openClone = () => {
    handleCloseMenu();
    const today = new Date().toISOString().slice(0, 10);
    const { id, status, previousRemaining, received, remaining, createdAt, updatedAt, writeOffs, ...copy } = invoiceData;
    setClone({ ...copy, invoiceNumber: '', invoiceDate: today, dueDate: today, terms: 'Due on Receipt' });
  };

  if (!invoiceData) {
    return (
      <View className="flex-1 p-4 bg-white items-center justify-center">
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      {/* Top Header */}
      <DetailPageHeader
        title="Invoice"
        onBack={handleNavigateBack}
        onEdit={handleOpenEdit}
        onMenu={handleOpenMenu}
      />

      {/* Header Stats */}
      <View className="bg-white px-4 py-4 flex-row border-b border-slate-200">
        <View className="flex-1 pl-4">
          <Text className="text-muted text-sm uppercase mb-1">
            Total Amount
          </Text>
          <Text className="text-2xl font-bold text-ink">
            {invoiceData.currency} {Number(invoiceData.total || 0).toFixed(2)}
          </Text>
        </View>
        <View className="flex-1 pr-4 border-l pl-4 border-icon">
          <Text className="text-muted text-sm uppercase mb-1">
            Balance Due
          </Text>
          <Text className="text-2xl font-bold text-danger-dark">
            {invoiceData.currency}{" "}
            {Number(invoiceData.remaining || 0).toFixed(2)}
          </Text>
        </View>
      </View>

      {/* Details Tab Content */}
      <KeyboardLift>
        <KeyboardScrollView
          className="flex-1 bg-white"
          contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
        >
          {/* Customer Profile Card */}
          <View className="bg-white rounded-md mb-4 border border-primary/20 p-5">
            <View className="flex-row items-center">
              <View className="w-12 h-12 rounded-full bg-primary/10 items-center justify-center mr-3">
                <Text className="text-xl font-black text-primary">
                  {customerInitial}
                </Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-bold text-ink">
                  {customerName}
                </Text>
                {customerEmail ? (
                  <Text className="text-sm text-slate-600 font-medium">
                    {customerEmail}
                  </Text>
                ) : null}
              </View>
            </View>
          </View>

          {/* Metadata Card */}
          <View className="bg-white rounded-md p-5 mb-4 shadow-sm border border-slate-200">
            <View className="flex-row justify-between items-start mb-6">
              <View>
                <Text className="text-muted text-sm mb-1">
                  Due on:{" "}
                  <Text className="font-bold text-ink">
                    {new Date(invoiceData.dueDate ?? '').toLocaleDateString()}
                  </Text>
                </Text>
                <Text className="text-icon text-xs">
                  Terms: Due on Receipt
                </Text>
              </View>
              <View
                className={`px-3 py-1 rounded-full flex-row items-center border ${statusStyle.bg} ${statusStyle.border}`}
              >
                <Text className={`text-xs font-bold ${statusStyle.text}`}>
                  {invoiceData.status}
                </Text>
              </View>
            </View>

            <View className="flex-row">
              <View className="flex-1">
                <Text className="text-icon text-xs mb-1 font-medium">
                  Invoice#
                </Text>
                <Text className="text-ink font-bold text-lg">
                  {invoiceData.invoiceNumber}
                </Text>
              </View>
              <View className="flex-1">
                <Text className="text-icon text-xs mb-1 font-medium">
                  Invoice Date
                </Text>
                <Text className="text-ink font-bold text-lg">
                  {new Date(invoiceData.invoiceDate ?? '').toLocaleDateString()}
                </Text>
              </View>
            </View>
          </View>

          {/* Items Card */}
          <View className="bg-white rounded-md p-5 mb-4 shadow-sm border border-slate-200">
            <Text className="font-bold text-lg mb-4 text-ink">
              Items ({invoiceData.items?.length || 0})
            </Text>
            {invoiceData.items?.map((item: RawInvoiceLine, index: number) => (
              <View
                key={index}
                className="flex-row justify-between items-start py-4 border-b border-slate-50 last:border-0"
              >
                <View className="flex-1 pr-4">
                  <Text className="font-bold text-ink text-base mb-1">
                    {item.name || item.description || "Item"}
                  </Text>
                  <Text className="text-muted text-sm">
                    {item.quantity} X {invoiceData.currency}
                    {Number(item.rate || 0).toFixed(2)}
                  </Text>
                </View>
                <Text className="font-bold text-ink text-base">
                  {invoiceData.currency}
                  {Number(Number(item.quantity || 0) * Number(item.rate || 0)).toFixed(2)}
                </Text>
              </View>
            ))}
          </View>

          {/* Totals Card */}
          <View className="bg-white rounded-md p-5 mb-6 shadow-sm border border-slate-200">
            <View className="flex-row justify-between mb-3">
              <Text className="text-slate-600 font-medium text-base">
                Sub Total
              </Text>
              <Text className="text-ink font-bold text-base">
                {invoiceData.currency}
                {Number(invoiceData.subTotal || invoiceData.total || 0).toFixed(2)}
              </Text>
            </View>
            {writeOff.writtenOff > 0 && (
              <View className="flex-row justify-between mb-3">
                <Text className="text-slate-600 font-medium text-base">Written Off</Text>
                <Text className="text-ink font-bold text-base">
                  {invoiceData.currency}
                  {writeOff.writtenOff.toFixed(2)}
                </Text>
              </View>
            )}
            <View className="flex-row justify-between pt-3 border-t border-slate-100">
              <Text className="text-ink font-bold text-xl">Total</Text>
              <Text className="text-ink font-bold text-xl">
                {invoiceData.currency}
                {Number(invoiceData.total || 0).toFixed(2)}
              </Text>
            </View>
          </View>

          {/* More Information (Notes) */}
          <View className="mb-8">
            <Text className="font-bold text-lg text-ink mb-3 ml-1">
              More Information
            </Text>
            {invoiceData.notes ? (
              <View className="bg-white rounded-md p-5 shadow-sm border border-slate-200">
                <RenderHtml
                  contentWidth={width - 72}
                  source={{ html: invoiceData.notes }}
                  tagsStyles={{
                    body: { color: colors.slate[700], fontSize: 15, lineHeight: 22 },
                    p: { marginBottom: 10 },
                  }}
        />
              </View>
            ) : (
              <Text className="text-icon italic ml-1">
                No additional notes.
              </Text>
            )}
          </View>

          <CommentsCard entityType="invoice" entityId={invoiceData.id ?? ''} />
        </KeyboardScrollView>
      </KeyboardLift>

      {/* Edit Modal */}
      <StandardModal visible={showEditForm} onClose={handleCloseEdit}>
        <InvoiceForm
          initialData={invoiceData}
          onSaveSuccess={handleSaveSuccess}
          onCancel={handleCloseEdit}
        />
      </StandardModal>

      {/* Menu Modal */}
      <Modal
        visible={showMenu}
        transparent
        animationType="fade"
        onRequestClose={handleCloseMenu}
      >
        <Pressable style={{ flex: 1 }} onPress={handleCloseMenu}>
          <View
            className="absolute right-3 bg-white rounded-md shadow-xl border border-slate-200 py-2 min-w-[280px]"
            style={{ top: insets.top + 8 }}
          >
            <Pressable
              onPress={handleOpenEmail}
              className="flex-row items-center justify-between px-4 py-3.5"
            >
              <Text className="text-base text-ink">Send Email</Text>
            </Pressable>

            <View className="h-[1px] bg-slate-100 my-1" />

            <Pressable
              onPress={handleOpenPreview}
              className="flex-row items-center justify-between px-4 py-3.5"
            >
              <Text className="text-base text-ink">Preview</Text>
            </Pressable>

            <Pressable
              onPress={onDownloadPress}
              className="flex-row items-center justify-between px-4 py-3.5"
            >
              <Text className="text-base text-ink">Download PDF</Text>
            </Pressable>

            <View className="h-[1px] bg-slate-100 my-1" />

            {writeOff.canWriteOff && (
              <Pressable
                onPress={() => {
                  handleCloseMenu();
                  writeOff.openWriteOff();
                }}
                className="px-4 py-3.5"
              >
                <Text className="text-base text-ink">Write Off</Text>
              </Pressable>
            )}
            {writeOff.writtenOff > 0 && (
              <Pressable
                onPress={() => {
                  handleCloseMenu();
                  writeOff.reverse();
                }}
                className="px-4 py-3.5"
              >
                <Text className="text-base text-ink">Reverse Write-off</Text>
              </Pressable>
            )}

            <Pressable onPress={openClone} className="px-4 py-3.5">
              <Text className="text-base text-ink">Clone Invoice</Text>
            </Pressable>

            <Pressable onPress={handleDelete} className="px-4 py-3.5">
              <Text className="text-base text-danger-dark">Delete</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>

      <StandardModal visible={!!clone} onClose={() => setClone(null)}>
        {clone ? <InvoiceForm initialData={clone} onCancel={() => setClone(null)} onSaveSuccess={() => setClone(null)} /> : null}
      </StandardModal>

      <WriteOffModal writeOff={writeOff} currency={invoiceData.currency ?? ''} />

      <DownloadPopIn
        visible={downloadSuccess}
        fileName={downloadFileName}
        onHide={handleHideDownloadPopIn}
      />
    </View>
  );
};

export default InvoiceDetail;

