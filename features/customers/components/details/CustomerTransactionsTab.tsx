import React from 'react';
import { View } from 'react-native';
import FilterChips from '@/components/ui/FilterChips';
import CustomerInvoicesTab from '@/features/customers/components/details/CustomerInvoicesTab';
import CustomerPaymentsTab from '@/features/customers/components/details/CustomerPaymentsTab';
import CustomerRecordList from '@/features/customers/components/details/CustomerRecordList';
import useTransactionType from '@/features/customers/hooks/details/useTransactionType';
import { TRANSACTION_TYPES } from '@/features/customers/helpers/transactionTypes';
import type { CustomerInvoice } from '@/features/customers/types/customer';
import type { CustomerPaymentsTabProps } from '@/features/customers/types/props';

/** Everything recorded for one customer, one kind at a time. */
const CustomerTransactionsTab: React.FC<CustomerPaymentsTabProps & { invoices: CustomerInvoice[] }> = ({ invoices, ...props }) => {
  const { type, setType } = useTransactionType();

  return (
    <View className="flex-1 bg-background">
      <FilterChips options={TRANSACTION_TYPES} value={type} onChange={setType} />
      {type === 'Invoices' ? (
        <CustomerInvoicesTab invoices={invoices} currency={props.currency} router={props.router} />
      ) : type === 'Payments' ? (
        <CustomerPaymentsTab {...props} />
      ) : (
        <CustomerRecordList customerId={props.customerData.id} type={type} />
      )}
    </View>
  );
};

export default CustomerTransactionsTab;
