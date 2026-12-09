import React from 'react';
import { View, Text } from 'react-native';
import type { RawInvoiceDoc, RawInvoiceLine } from '@/features/invoices/types/invoice/invoice';

/** Card listing the invoice lines */
const InvoiceItemsCard: React.FC<{ invoiceData: RawInvoiceDoc }> = ({ invoiceData }) => (
  <View className="bg-white rounded-md p-5 mb-4 shadow-sm border border-slate-200">
    <Text className="font-bold text-lg mb-4 text-ink">Items ({invoiceData.items?.length || 0})</Text>
    {invoiceData.items?.map((item: RawInvoiceLine, index: number) => (
      <View key={index} className="flex-row justify-between items-start py-4 border-b border-slate-50 last:border-0">
        <View className="flex-1 pr-4">
          <Text className="font-bold text-ink text-base mb-1">{item.name || item.description || 'Item'}</Text>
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
);

export default InvoiceItemsCard;
