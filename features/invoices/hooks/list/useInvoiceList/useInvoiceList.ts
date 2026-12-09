import { useState } from 'react';
import getInvoiceStatusStyle from '@/features/invoices/helpers/invoiceStatus/getInvoiceStatusStyle';
import { useRouter } from 'expo-router';
import useSWR, { mutate as globalMutate } from 'swr';
import axios from '@/lib/api';
import { UIInvoiceListItem } from '@/features/invoices/types/invoice/invoice';
import INVOICES_KEY from './INVOICES_KEY';
import INVOICE_FILTER_TABS from './INVOICE_FILTER_TABS';
import type { RawInvoiceDoc } from '@/features/invoices/types/invoice/invoice';

const fetchInvoices = async (): Promise<UIInvoiceListItem[]> => {
    const response = await axios.get(INVOICES_KEY);
    const data = Array.isArray(response.data) ? response.data : response.data.invoices || [];
    return data.map((inv: RawInvoiceDoc) => ({
        id: inv.id,
        invoiceNumber: inv.invoiceNumber,
        customerName: inv.customer?.customerName || inv.customerName || (typeof inv.customerId === 'object' ? inv.customerId?.customerName : undefined) || 'Unknown',
        date: inv.invoiceDate,
        dueDate: inv.dueDate,
        amount: inv.total || 0,
        currency: inv.currency || 'PKR',
        status: inv.status || 'Draft',
        raw: inv
    }));
};

const useInvoiceList = () => {
    const router = useRouter();
    const { data, isLoading, mutate } = useSWR<UIInvoiceListItem[]>(INVOICES_KEY, fetchInvoices, {
        revalidateOnFocus: false,
        dedupingInterval: 30000,
        onError: (error) => console.error('Failed to fetch invoices:', error),
    });
    const invoices = data ?? [];
    // Loader only on a cold first load, when nothing is cached yet
    const loading = isLoading && !data;
    const [refreshing, setRefreshing] = useState(false);
    const [filter, setFilter] = useState<'all' | 'Draft' | 'Sent' | 'Paid' | 'Overdue' | 'Cancelled' | 'Partially Paid'>('all');
    const [searchQuery, setSearchQuery] = useState('');

    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);
    const [editingInvoice, setEditingInvoice] = useState<RawInvoiceDoc | null>(null);

    const refreshInvoices = async () => {
        setRefreshing(true);
        try {
            await mutate();
        } finally {
            setRefreshing(false);
        }
    };

    const filteredInvoices = invoices.filter((inv) => {
        const matchesFilter = filter === 'all' || inv.status === filter; // Exact match for status
        const search = searchQuery.toLowerCase();
        const matchesSearch =
            inv.invoiceNumber?.toLowerCase().includes(search) ||
            inv.customerName?.toLowerCase().includes(search) ||
            inv.status?.toLowerCase().includes(search);

        return matchesFilter && matchesSearch;
    });

    const handleEdit = (invoice: RawInvoiceDoc) => {
        setEditingInvoice(invoice);
        setShowEditForm(true);
    };

    const handleCancel = () => {
        setShowAddForm(false);
        setShowEditForm(false);
        setEditingInvoice(null);
    };

    const handleOpenAdd = () => {
        setShowAddForm(true);
    };

    const handleSaveSuccess = () => {
        handleCancel();
        refreshInvoices();
    };

    const handleInvoicePress = (item: UIInvoiceListItem) => {
        const raw = item.raw;
        const templateData = raw.templateId && typeof raw.templateId === 'object' ? raw.templateId : null;
        router.push({
            pathname: "/invoices/[id]",
            params: {
                id: String(raw.id),
                invoiceData: JSON.stringify(raw),
                template: templateData ? JSON.stringify(templateData) : undefined
            }
        });
    };

    return {
        // Data
        invoices: filteredInvoices,
        allInvoices: invoices,
        loading,
        refreshing,

        // Filter & Search
        filter,
        setFilter,
        searchQuery,
        setSearchQuery,
        filterTabs: INVOICE_FILTER_TABS,

        refreshInvoices,
        refetch: () => mutate(),
        getStatusStyle: getInvoiceStatusStyle,

        // UI State & Actions
        showAddForm,
        setShowAddForm,
        showEditForm,
        setShowEditForm,
        editingInvoice,
        setEditingInvoice,
        handleEdit,
        handleCancel,
        handleOpenAdd,
        handleSaveSuccess,
        handleInvoicePress,
    };
};

export default useInvoiceList;
