import { FormEvent, Dispatch, SetStateAction } from 'react';
import type { Payment, InvoiceDetail, CustomerOption } from './payment';

export interface UsePaymentDetailsReturn {
  payment: Payment | null;
  loading: boolean;
  error: string | null;
}

export interface UseCreatePaymentReturn {
  amountReceived: number | "";
  setAmountReceived: Dispatch<SetStateAction<number | "">>;
  bankCharges: number | "";
  setBankCharges: Dispatch<SetStateAction<number | "">>;
  paymentDate: string;
  setPaymentDate: Dispatch<SetStateAction<string>>;
  paymentNumber: number | "";
  setPaymentNumber: Dispatch<SetStateAction<number | "">>;
  paymentMode: "Cash" | "Bank Transfer" | "Bank Remittance" | "Cheque" | "Other";
  setPaymentMode: Dispatch<SetStateAction<"Cash" | "Bank Transfer" | "Bank Remittance" | "Cheque" | "Other">>;
  referenceNo: string;
  setReferenceNo: Dispatch<SetStateAction<string>>;
  searchTerm: string;
  setSearchTerm: Dispatch<SetStateAction<string>>;
  isDropdownOpen: boolean;
  openDropdown: () => void;
  closeDropdown: () => void;
  filteredCustomers: CustomerOption[];
  customersLoading: boolean;
  handleCustomerSelect: (customer: CustomerOption) => void;
  selectedCustomer: CustomerOption | null;
  selectedCustomerId: string;
  appliedAmounts: Record<string, number>;
  handleAppliedAmountChange: (invoiceId: string, value: string) => void;
  handlePayInFull: (invoiceId: string, remaining: number) => void;
  handleClearApplied: () => void;
  payAllRemaining: boolean;
  handlePayAllRemainingToggle: () => void;
  unpaidInvoices: InvoiceDetail[];
  currency: string;
  totalApplied: number;
  amountInExcess: number;
  formatAmount: (value: number) => string;
  handleSubmit: (event?: FormEvent<HTMLFormElement>, saveMode?: 'draft' | 'paid' | 'send') => Promise<{ success: boolean; paymentId?: string; mode?: string; error?: string }>;
  creating: boolean;
  createError: string | null;
  handleCancel: () => void;
}
