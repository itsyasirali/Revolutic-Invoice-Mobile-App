import React from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import StandardModal from '@/components/ui/StandardModal';
import InputField from '@/components/ui/InputField';
import { colors } from '@/lib/colors';
import type useWriteOffInvoice from '@/features/invoices/hooks/actions/useWriteOffInvoice';

const WriteOffModal: React.FC<{ writeOff: ReturnType<typeof useWriteOffInvoice>; currency: string }> = ({ writeOff, currency }) => (
  <StandardModal visible={writeOff.open} onClose={writeOff.close} height="auto">
    <View className="p-5 pb-8">
      <Text className="text-lg font-bold text-ink">Write Off Invoice</Text>
      <Text className="text-sm text-muted mt-1 mb-4">
        Maximum: {currency} {writeOff.max.toFixed(2)}
      </Text>
      <InputField label="Amount *" value={writeOff.amount} onChangeText={writeOff.setAmount} placeholder="Enter amount" keyboardType="decimal-pad" />
      {!!writeOff.amountError && <Text className="text-xs text-danger-dark -mt-2 mb-3">{writeOff.amountError}</Text>}
      <InputField label="Reason *" value={writeOff.reason} onChangeText={writeOff.setReason} placeholder="Enter reason" multiline />

      <View className="flex-row gap-3 mt-2">
        <Pressable onPress={writeOff.close} className="flex-1 py-3.5 rounded-md border border-slate-200 items-center">
          <Text className="text-ink font-semibold">Cancel</Text>
        </Pressable>
        <Pressable
          onPress={writeOff.submit}
          disabled={!writeOff.canSubmit}
          className={`flex-1 py-3.5 rounded-md items-center bg-danger ${writeOff.canSubmit ? '' : 'opacity-40'}`}
        >
          {writeOff.saving ? <ActivityIndicator size="small" color={colors.white} /> : <Text className="text-white font-bold">Write Off</Text>}
        </Pressable>
      </View>
    </View>
  </StandardModal>
);

export default WriteOffModal;
