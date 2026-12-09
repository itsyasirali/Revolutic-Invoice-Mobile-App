import type { Contact, Customer, CustomerInvoice, PaymentTransaction } from '@/features/customers/types/customer';
import type { useRouter } from 'expo-router';

export interface CustomerFormProps {
  customer?: Customer | null;
  onSave?: (
    customerData: Partial<Customer>,
  ) => Promise<{ success: boolean; error?: string }>;
  onCancel: () => void;
  onSaveSuccess?: (saved?: Customer) => void;
  loading?: boolean;
}

export interface CustomerInfoTabProps {
    customerData: Customer;
    currency: string;
    firstContact?: Contact;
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
    invoices: CustomerInvoice[];
    currency: string;
    router: ReturnType<typeof useRouter>;
}

export interface CustomerPaymentsTabProps {
    payments: PaymentTransaction[];
    currency: string;
    customerData: Customer;
    router: ReturnType<typeof useRouter>;
}

export type CustomerRecordType = 'Quotes' | 'Expenses' | 'Time';

/** A quote, expense or time entry as listed by the API; fields differ by kind */
export interface CustomerRecordRaw {
    id: number;
    customerId?: number | string;
    currency?: string;
    status?: string;
    total?: number | string;
    quoteNumber?: string;
    quoteDate?: string;
    expenseNumber?: string;
    expenseDate?: string;
    category?: { name?: string } | null;
    project?: string;
    entryNumber?: string;
    date?: string;
    duration?: number | string;
    amount?: number | string;
    customer?: { currency?: string } | null;
}

export interface CustomerRecordRow {
    id: number;
    path: '/quotes/[id]' | '/expenses/[id]' | '/time-tracking/[id]';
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
