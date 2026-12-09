import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { Item } from '@/features/items/types/items';
import axios from '@/lib/api';
import { state, listeners } from './shared';

const FRESH_MS = 30_000;

const useItemList = () => {
    const router = useRouter();
    // Instant initialization from memory cache
    const [items, setItems] = useState<Item[]>(state.itemCache);
    // Loader is ONLY shown on cold first launch when cache is completely empty
    const [loading, setLoading] = useState<boolean>(!state.hasFetchedItemsOnce && state.itemCache.length === 0);
    const [refreshing, setRefreshing] = useState<boolean>(false);
    const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all');
    const [showAddForm, setShowAddForm] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const fetchItems = useCallback(async (isRefresh = false) => {
        if (isRefresh) {
            setRefreshing(true);
        } else if (!state.hasFetchedItemsOnce && state.itemCache.length === 0) {
            setLoading(true);
        }

        try {
            const response = await axios.get('/api/items');
            const itemsData = response.data?.items || response.data || [];
            const safeData = Array.isArray(itemsData) ? itemsData : [];
            state.itemCache = safeData;
            state.hasFetchedItemsOnce = true;
            state.lastItemsFetchAt = Date.now();
            setItems(safeData);
        } catch (error) {
            console.error('Failed to fetch items:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        listeners.add(setItems);
        return () => {
            listeners.delete(setItems);
        };
    }, []);

    useEffect(() => {
        // Silently sync in the background, but skip it while the cache is fresh.
        if (Date.now() - state.lastItemsFetchAt > FRESH_MS) fetchItems(false);
    }, [fetchItems]);

    // Client-side filtering
    const filteredItems = filter === 'all'
        ? items
        : items.filter(c => c.status?.toLowerCase() === filter.toLowerCase());

    const handleItemPress = (item: Item) => {
        router.push({
            pathname: '/items/[id]',
            params: { id: String(item.id), item: JSON.stringify(item) },
        });
    };

    const handleCancelAdd = () => {
        setShowAddForm(false);
    };

    const displayItems = filteredItems.filter((item) => {
        const search = searchQuery.toLowerCase();
        const name = item.name ?? '';
        const description = item.description ?? '';

        return (
            name.toLowerCase().includes(search) ||
            description.toLowerCase().includes(search)
        );
    });

    const handleOpenAdd = () => {
        setShowAddForm(true);
    };

    const handleSaveSuccess = () => {
        setShowAddForm(false);
        fetchItems(true);
    };

    const filterTabs = [
        { key: 'all', label: 'All' },
        { key: 'active', label: 'Active' },
        { key: 'inactive', label: 'Inactive' },
    ] as const;

    return {
        items,
        loading,
        refreshing,
        filter,
        showAddForm,
        searchQuery,
        displayItems,
        filterTabs,

        setFilter,
        setShowAddForm,
        setSearchQuery,

        refetch: () => fetchItems(true),
        handleItemPress,
        handleCancelAdd,
        handleOpenAdd,
        handleSaveSuccess,
    };
};

export default useItemList;
