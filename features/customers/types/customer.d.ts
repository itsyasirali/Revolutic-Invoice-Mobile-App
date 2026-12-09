// Contact interface
export interface Contact {
    firstName?: string;
    lastName?: string;
    email?: string;
    contact?: string;
}

// Payment Transaction interface (Simplified for Mobile)
export interface PaymentTransaction {
    id: string;
    paymentDate: string | Date;
    paymentNumber?: number;
    referenceNo?: string;
    paymentMode: 'Cash' | 'Bank Transfer' | 'Bank Remittance' | 'Cheque' | 'Other';
    amountReceived: number;
    bankCharges?: number;
    currency?: string;
    amount?: number | string;
    paymentNumber?: number;
}

/** An invoice listed on the customer detail response */
export interface CustomerInvoice {
    id?: number | string;
    invoiceNumber?: string;
    invoice?: string;
    invoiceDate?: string;
    dueDate?: string;
    date?: string;
    createdAt?: string;
    total?: number | string;
    totalAmount?: number | string;
    amount?: number | string;
    remaining?: number | string;
    received?: number | string;
    status?: string;
    currency?: string;
}

export type CustomerType = 'Business' | 'Individual';

export interface Customer {
    id: string;
    userId?: string;
    customerType: CustomerType;
    salutation?: string;
    firstName?: string;
    lastName?: string;
    companyName?: string;
    customerName?: string;
    currency: string;
    email?: string;
    phone?: string;
    address?: string;
    remarks?: string;
    documents?: string[];
    status?: string;
    contacts?: Contact[];
    receivables?: number;
    unusedCredits?: number;
    payments?: PaymentTransaction[];
    invoices?: CustomerInvoice[]; // Populated from backend
    createdAt?: string | Date;
    updatedAt?: string | Date;
}
