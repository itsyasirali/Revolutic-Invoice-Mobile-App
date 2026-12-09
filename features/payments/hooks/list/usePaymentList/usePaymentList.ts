import { useState } from 'react';
import { useRouter } from 'expo-router';
import useSWR, { mutate as globalMutate } from 'swr';
import axios from '@/lib/api';
import type { RawPaymentDoc } from '@/features/payments/types/payment/payment';
import { colors } from '@/lib/colors';
import { paymentsKey } from './shared';

const fetchPayments = async (key: string): Promise<RawPaymentDoc[]> => {
    const response = await axios.get(key);
    return Array.isArray(response.data) ? response.data : (response.data.payments || []);
};

const usePaymentList = () => {
    const [filter, setFilter] = useState<string>('all');
    // Same key => every caller (dashboard hooks, payments screen) shares one request.
    const { data, isLoading, error: swrError, mutate } = useSWR<RawPaymentDoc[]>(paymentsKey(filter), fetchPayments, {
        revalidateOnFocus: false,
        dedupingInterval: 30000,
    });
    const payments = data ?? [];
    // Loader is ONLY shown on cold first launch when nothing is cached
    const loading = isLoading && !data;
    const error = swrError ? 'Failed to fetch payments' : null;
    const [refreshing, setRefreshing] = useState<boolean>(false);
    const [searchQuery, setSearchQuery] = useState<string>('');

    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);
    const [editingPayment, setEditingPayment] = useState<RawPaymentDoc | null>(null);
    const [formLoading, setFormLoading] = useState(false);

    const refreshPayments = async () => {
        setRefreshing(true);
        try {
            await mutate();
        } finally {
            setRefreshing(false);
        }
    };

    const handleSaveSuccess = async () => {
        await refreshPayments();
        setShowAddForm(false);
        setShowEditForm(false);
        setEditingPayment(null);
    };

    const handleEditPayment = (payment: RawPaymentDoc) => {
        setEditingPayment(payment);
        setShowEditForm(true);
    };

    // Derived state for filtered payments (client-side search)
    const filteredPayments = payments.filter((payment) => {
        const search = searchQuery.toLowerCase();
        const customerName = (payment.customer?.customerName || payment.customer?.companyName || payment.customer?.firstName || '').toLowerCase();
        const reference = (payment.reference || '').toLowerCase();
        const status = (payment.status || '').toLowerCase();
        const mode = (payment.paymentMode || payment.paymentMethod || '').toLowerCase();

        return (
            customerName.includes(search) ||
            reference.includes(search) ||
            status.includes(search) ||
            mode.includes(search)
        );
    });

    const router = useRouter();

    const filterTabs = [
        { key: 'all', label: 'All' },
        { key: 'Cash', label: 'Cash' },
        { key: 'Bank Transfer', label: 'Bank Transfer' },
        { key: 'Credit Card', label: 'Credit Card' },
        { key: 'Check', label: 'Check' },
        { key: 'Other', label: 'Other' },
    ];

    const getStatusStyle = (status: string) => {
        const normalizedStatus = (status || '').toLowerCase();
        switch (normalizedStatus) {
            case 'cash': return { bg: 'bg-primary/10', text: 'text-primary', icon: 'cash' as const, hex: colors.primary };
            case 'bank transfer': return { bg: 'bg-primary/10', text: 'text-primary', icon: 'business' as const, hex: colors.primary };
            case 'credit card': return { bg: 'bg-primary/10', text: 'text-primary', icon: 'card' as const, hex: colors.primary };
            case 'check': return { bg: 'bg-primary/10', text: 'text-primary', icon: 'document-text' as const, hex: colors.primary };
            case 'other': return { bg: 'bg-primary/10', text: 'text-primary', icon: 'pricetag' as const, hex: colors.primary };
            default: return { bg: 'bg-primary/10', text: 'text-primary', icon: 'help-circle' as const, hex: colors.primary };
        }
    };

    const getCustomerName = (payment: RawPaymentDoc) => {
        if (payment.customer) {
            return payment.customer.customerName || payment.customer.companyName || payment.customer.firstName || 'Unknown Customer';
        }
        return 'Unknown Customer';
    };

    const handleOpenAdd = () => {
        setShowAddForm(true);
    };

    const handleCloseAdd = () => {
        setShowAddForm(false);
    };

    const handleCloseEdit = () => {
        setShowEditForm(false);
        setEditingPayment(null);
    };

    const handlePaymentPress = (payment: RawPaymentDoc) => {
        router.push({
            pathname: "/payments/[id]",
            params: { id: String(payment.id), payment: JSON.stringify(payment) }
        });
    };

    return {
        payments: filteredPayments, // Return filtered list
        allPayments: payments, // Return raw list if needed
        loading,
        refreshing,
        error,
        filter,
        setFilter,
        searchQuery,
        setSearchQuery,
        refreshPayments,
        fetchPayments: () => mutate(),
        showAddForm,
        setShowAddForm,
        showEditForm,
        setShowEditForm,
        editingPayment,
        setEditingPayment,
        formLoading,
        setFormLoading, // Kept for compatibility, though likely unused by form now
        handleSaveSuccess,
        handleEditPayment,
        filterTabs,
        getStatusStyle,
        getCustomerName,
        handleOpenAdd,
        handleCloseAdd,
        handleCloseEdit,
        handlePaymentPress,
    };
};

export default usePaymentList;
