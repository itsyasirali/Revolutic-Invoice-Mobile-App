import { useState, useEffect, useMemo, useCallback } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Linking, Alert } from 'react-native';
import type { Customer, CustomerInvoice } from '@/features/customers/types/customer';
import axios from '@/lib/api';
import useCustomerDelete from '@/features/customers/hooks/actions/useCustomerDelete';
import updateCustomerInCache from '@/features/customers/hooks/list/useCustomerList/updateCustomerInCache';
import confirmDelete from '@/lib/utils/confirmDelete';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';
import type { RawInvoiceDoc } from '@/features/invoices/types/invoice/invoice';

const useCustomerDetails = () => {
    const { id, customer } = useLocalSearchParams();
    const router = useRouter();

    const [customerData, setCustomerData] = useState<Customer | null>(null);
    const [activeTab, setActiveTab] = useState<'details' | 'transactions' | 'statement'>('details');
    const [showEditForm, setShowEditForm] = useState(false);
    const [showNewInvoiceForm, setShowNewInvoiceForm] = useState(false);
    const [showMenu, setShowMenu] = useState(false);
    const [expandMoreInfo, setExpandMoreInfo] = useState(false);
    const [expandContacts, setExpandContacts] = useState(false);

    useEffect(() => {
        if (!customer) return;
        try {
            const raw = Array.isArray(customer) ? customer[0] : customer;
            const parsed: Customer = JSON.parse(raw);
            setCustomerData(parsed);
        } catch (err) {
            console.error('Error parsing customer data:', err);
        }
    }, [customer]);

    // The route id is the source of truth: refresh (or load, on a deep link) from the API.
    useEffect(() => {
        const customerId = Array.isArray(id) ? id[0] : id;
        if (!customerId) return;
        axios.get(`/api/customers/${customerId}`)
            .then((res) => {
                if (res.data?.customer) setCustomerData((prev) => ({ ...prev, ...res.data.customer }) as Customer);
            })
            .catch((err) => console.error('Failed to load customer:', err));
    }, [id]);

    const currency = customerData?.currency || 'PKR';
    const firstContact = customerData?.contacts?.[0];

    const handleCall = useCallback((number?: string) => {
        if (number) Linking.openURL(`tel:${number}`);
        else Alert.alert('No Number', 'This customer does not have a phone number.');
    }, []);

    const handleEmail = useCallback((email?: string) => {
        if (email) Linking.openURL(`mailto:${email}`);
        else Alert.alert('No Email', 'This customer does not have an email address.');
    }, []);

    const handleStatusToggle = useCallback(async () => {
        if (!customerData) return;
        const makeActive = customerData.status !== 'Active';

        try {
            // Same endpoint the web list uses. A full PUT would also have to resend
            // every contact, and the server rejects it without at least one.
            await axios.put('/api/customers/batch-update', {
                customers: [customerData.id],
                status: makeActive ? 'active' : 'inactive',
            });
            const updated = { ...customerData, status: makeActive ? 'Active' : 'inActive' } as Customer;
            setCustomerData(updated);
            updateCustomerInCache(updated);
            Alert.alert('Success', `Customer marked as ${makeActive ? 'Active' : 'Inactive'}`);
        } catch (error) {
            console.error('Failed to update status:', error);
            Alert.alert('Error', getErrorMessage(error, 'Failed to update status'));
        }
        setShowMenu(false);
    }, [customerData]);

    // After an edit the details screen shows the saved customer straight away.
    const handleEditSuccess = useCallback((saved?: Customer) => {
        if (saved) setCustomerData((prev) => (prev ? { ...prev, ...saved } : saved));
        setShowEditForm(false);
    }, []);

    const handleEditFormCancel = useCallback(() => {
        setShowEditForm(false);
    }, []);

    const handleCreateInvoice = useCallback((newInvoice?: RawInvoiceDoc) => {
        if (newInvoice && customerData) {
            const updatedInvoices = [newInvoice as CustomerInvoice, ...(customerData.invoices || [])];
            setCustomerData({ ...customerData, invoices: updatedInvoices });
            Alert.alert('Success', 'Invoice created successfully');
        }
        setShowNewInvoiceForm(false);
    }, [customerData]);

    // Derived sorted data for views
    const invoices = useMemo(() => {
        return [...(customerData?.invoices || [])].sort((a, b) => {
            const dateA = new Date(a.dueDate || a.invoiceDate || a.createdAt || a.date || '').getTime();
            const dateB = new Date(b.dueDate || b.invoiceDate || b.createdAt || b.date || '').getTime();
            return dateB - dateA;
        });
    }, [customerData?.invoices]);

    const payments = useMemo(() => {
        return [...(customerData?.payments || [])].sort(
            (a, b) => new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime()
        );
    }, [customerData?.payments]);

    const { deleteCustomer, deleteLoading } = useCustomerDelete();

    const handleDelete = useCallback(() => {
        if (!customerData) return;
        setShowMenu(false);
        confirmDelete({
            title: "Delete Customer",
            message: "Are you sure you want to delete this customer?",
            onConfirm: async () => {
                const res = await deleteCustomer(customerData.id);
                if (res.success) router.back();
                else Alert.alert("Error", res.error || "Failed to delete customer");
            },
        });
    }, [customerData, deleteCustomer, router]);

    const handleOpenEdit = useCallback(() => setShowEditForm(true), []);
    const handleCloseEdit = useCallback(() => setShowEditForm(false), []);
    const handleOpenNewInvoice = useCallback(() => setShowNewInvoiceForm(true), []);
    const handleCloseNewInvoice = useCallback(() => setShowNewInvoiceForm(false), []);
    const handleOpenMenu = useCallback(() => setShowMenu(true), []);
    const handleCloseMenu = useCallback(() => setShowMenu(false), []);
    const handleNavigateBack = useCallback(() => router.back(), [router]);
    const toggleExpandMoreInfo = useCallback(() => setExpandMoreInfo(prev => !prev), []);
    const toggleExpandContacts = useCallback(() => setExpandContacts(prev => !prev), []);

    return {
        customerData,
        activeTab,
        showEditForm,
        showNewInvoiceForm,
        showMenu,
        expandMoreInfo,
        expandContacts,
        currency,
        firstContact,
        invoices,
        payments,
        deleteLoading,

        setActiveTab,
        setShowEditForm,
        setShowNewInvoiceForm,
        setShowMenu,
        setExpandMoreInfo,
        setExpandContacts,

        handleCall,
        handleEmail,
        handleStatusToggle,
        handleCreateInvoice,
        handleEditFormCancel,
        handleEditSuccess,
        handleDelete,
        handleOpenEdit,
        handleCloseEdit,
        handleOpenNewInvoice,
        handleCloseNewInvoice,
        handleOpenMenu,
        handleCloseMenu,
        handleNavigateBack,
        toggleExpandMoreInfo,
        toggleExpandContacts,
        router,
    };
};

export default useCustomerDetails;
