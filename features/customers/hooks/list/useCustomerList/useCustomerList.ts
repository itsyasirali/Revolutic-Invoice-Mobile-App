import { useState, useCallback, useEffect, useMemo } from 'react';
import { useRouter } from 'expo-router';
import { Customer } from '@/features/customers/types/customer';
import axios from '@/lib/api';
import { state, listeners } from './shared';

const FRESH_MS = 30_000;

const useCustomerList = () => {
    const router = useRouter();
    // Instant initialization from memory cache
    const [customers, setCustomers] = useState<Customer[]>(state.customerCache);
    // Loader is ONLY shown on cold first launch when cache is completely empty
    const [loading, setLoading] = useState<boolean>(!state.hasFetchedCustomersOnce && state.customerCache.length === 0);
    const [refreshing, setRefreshing] = useState<boolean>(false);
    const [filter, setFilter] = useState('all');

    const [showAddForm, setShowAddForm] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const fetchCustomers = useCallback(async (isRefresh = false) => {
        if (isRefresh) {
            setRefreshing(true);
        } else if (!state.hasFetchedCustomersOnce && state.customerCache.length === 0) {
            setLoading(true);
        }

        try {
            const response = await axios.get('/api/customers');
            const data = response.data.customers || [];
            state.customerCache = data;
            state.hasFetchedCustomersOnce = true;
            state.lastCustomersFetchAt = Date.now();
            setCustomers(data);
        } catch (error) {
            console.error('Failed to fetch customers:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        listeners.add(setCustomers);
        return () => {
            listeners.delete(setCustomers);
        };
    }, []);

    useEffect(() => {
        // Silently sync in the background, but skip it while the cache is fresh.
        if (Date.now() - state.lastCustomersFetchAt > FRESH_MS) fetchCustomers(false);
    }, [fetchCustomers]);

    const filteredCustomers = useMemo(() => {
        return filter.toLowerCase() === 'all'
            ? customers
            : customers.filter(c => c.status?.toLowerCase() === filter.toLowerCase());
    }, [filter, customers]);

    const handleCustomerPress = useCallback((customer: Customer) => {
        router.push({
            pathname: '/customers/[id]',
            params: { id: String(customer.id), customer: JSON.stringify(customer) },
        });
    }, [router]);

    const handleCancelAdd = useCallback(() => {
        setShowAddForm(false);
    }, []);

    const displayCustomers = useMemo(() => {
        const search = searchQuery.toLowerCase().trim();
        if (!search) return filteredCustomers;

        return filteredCustomers.filter(c => {
            const customerName = c.customerName ?? '';
            const companyName = c.companyName ?? '';
            const email = c.email ?? '';

            return (
                customerName.toLowerCase().includes(search) ||
                companyName.toLowerCase().includes(search) ||
                email.toLowerCase().includes(search)
            );
        });
    }, [filteredCustomers, searchQuery]);

    const handleOpenAdd = useCallback(() => {
        setShowAddForm(true);
    }, []);

    const handleSaveSuccess = useCallback(() => {
        setShowAddForm(false);
        fetchCustomers(true);
    }, [fetchCustomers]);

    const filterTabs = [
        { key: 'all', label: 'All' },
        { key: 'active', label: 'Active' },
        { key: 'inactive', label: 'Inactive' },
    ] as const;

    return {
        customers,
        loading,
        refreshing,
        filter,
        showAddForm,
        searchQuery,
        displayCustomers,
        filterTabs,

        setFilter,
        setShowAddForm,
        setSearchQuery,

        refetch: () => fetchCustomers(true),
        fetchCustomers,
        handleCustomerPress,
        handleCancelAdd,
        handleOpenAdd,
        handleSaveSuccess,
    };
};

export default useCustomerList;
