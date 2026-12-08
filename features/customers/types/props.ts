import type { Customer } from '@/features/customers/types/customer';
import type { useRouter } from 'expo-router';

export interface CustomerFormProps {
  customer?: Customer | null;
  onSave?: (
    customerData: Partial<Customer>,
  ) => Promise<{ success: boolean; error?: string }>;
  onCancel: () => void;
  onSaveSuccess?: (saved?: any) => void;
  loading?: boolean;
}

export interface CustomerInfoTabProps {
    customerData: Customer;
    currency: string;
    firstContact: any;
    expandMoreInfo: boolean;
    setExpandMoreInfo: (val: boolean) => void;
    expandContacts: boolean;
    setExpandContacts: (val: boolean) => void;
    handleCall: (number?: string) => void;
    handleEmail: (email?: string) => void;
    /** Extra cards under the information. */
    footer?: React.ReactNode;
}

export interface CustomerInvoicesTabProps {
    invoices: any[];
    currency: string;
    router: ReturnType<typeof useRouter>;
}

export interface CustomerPaymentsTabProps {
    payments: any[];
    currency: string;
    customerData: Customer;
    router: ReturnType<typeof useRouter>;
}

export type CustomerRecordType = 'Quotes' | 'Expenses' | 'Time';

export interface CustomerRecordRow {
    id: number;
    path: string;
    title: string;
    subtitle: string;
    amount: string;
    status: string;
}

export interface PickedDocument {
    uri: string;
    name: string;
    type: string;
}
