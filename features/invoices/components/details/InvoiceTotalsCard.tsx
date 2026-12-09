import React from 'react';
import { View, Text } from 'react-native';
import type { RawInvoiceDoc } from '@/features/invoices/types/invoice/invoice';

/** Card with sub total, write-off and total */
const InvoiceTotalsCard: React.FC<{ invoiceData: RawInvoiceDoc; writtenOff: number }> = ({
  invoiceData,
  writtenOff,
}) => (
  <View className="bg-white rounded-md p-5 mb-6 shadow-sm border border-slate-200">
    <View className="flex-row justify-between mb-3">
      <Text className="text-slate-600 font-medium text-base">Sub Total</Text>
      <Text className="text-ink font-bold text-base">
        {invoiceData.currency}
        {Number(invoiceData.subTotal || invoiceData.total || 0).toFixed(2)}
      </Text>
    </View>
    {writtenOff > 0 && (
      <View className="flex-row justify-between mb-3">
        <Text className="text-slate-600 font-medium text-base">Written Off</Text>
        <Text className="text-ink font-bold text-base">
          {invoiceData.currency}
          {writtenOff.toFixed(2)}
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
);

export default InvoiceTotalsCard;
