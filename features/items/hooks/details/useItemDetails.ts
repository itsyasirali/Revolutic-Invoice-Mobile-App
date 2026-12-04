import { useState, useEffect } from 'react';
import getStatusStyle from '@/features/invoices/helpers/invoiceStatus/getStatusStyle';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert } from 'react-native';
import { Item } from '@/features/items/types/items';
import useItemDelete from '@/features/items/hooks/actions/useItemDelete';
import axios from '@/lib/api';
import updateItemInCache from '@/features/items/hooks/list/useItemList/updateItemInCache';
import useItemList from '@/features/items/hooks/list/useItemList/useItemList';
import confirmDelete from '@/lib/utils/confirmDelete';
import type { ItemDetailTab } from '@/features/items/types/items';

const useItemDetails = () => {
    const { id, item } = useLocalSearchParams();
    const { items } = useItemList();
    const router = useRouter();
    const { deleteItem } = useItemDelete();

    const [itemData, setItemData] = useState<Item | null>(null);
    const [activeTab, setActiveTab] = useState<ItemDetailTab>('Overview');
    const [showEditForm, setShowEditForm] = useState(false);
    const [showCloneForm, setShowCloneForm] = useState(false);
    const [showMenu, setShowMenu] = useState(false);
    const [expandMoreInfo, setExpandMoreInfo] = useState(false);

    useEffect(() => {
        if (!item) return;
        try {
            const raw = Array.isArray(item) ? item[0] : item;
            const parsed: Item = JSON.parse(raw);
            setItemData(parsed);
        } catch (err) {
            console.error('Error parsing item data:', err);
        }
    }, [item]);

    // Deep link without data: find the item by its route id in the list.
    useEffect(() => {
        if (item) return;
        const itemId = Array.isArray(id) ? id[0] : id;
        const found = items.find((i) => String(i.id) === itemId);
        if (found) setItemData(found);
    }, [id, item, items]);

    const handleStatusToggle = async () => {
        if (!itemData) return;
        const newStatus = itemData.status === 'Active' ? 'inActive' : 'Active';

        try {
            const res = await axios.put(`/api/items/${itemData.id}`, { status: newStatus });
            if (res.data.item) {
                setItemData(res.data.item);
                updateItemInCache(res.data.item);
                Alert.alert('Success', `Item marked as ${newStatus === 'Active' ? 'Active' : 'Inactive'}`);
            }
        } catch (error: any) {
            console.error('Failed to update status:', error);
            Alert.alert('Error', 'Failed to update status');
        }
        setShowMenu(false);
    };

    const handleDelete = async () => {
        if (!itemData) return;
        confirmDelete({
            onConfirm: async () => {
                const res = await deleteItem(itemData.id);
                if (res.success) router.back();
                else Alert.alert('Error', res.error || 'Delete failed');
            },
        });
        setShowMenu(false);
    };

    const handleOpenEdit = () => {
        setShowMenu(false);
        setShowEditForm(true);
    };

    const handleCloseEdit = () => {
        setShowEditForm(false);
    };

    const handleOpenClone = () => {
        setShowMenu(false);
        setShowCloneForm(true);
    };

    const handleCloseClone = () => {
        setShowCloneForm(false);
    };

    const handleOpenMenu = () => {
        setShowMenu(true);
    };

    const handleCloseMenu = () => {
        setShowMenu(false);
    };

    const handleNavigateBack = () => {
        router.back();
    };

    const toggleExpandMoreInfo = () => {
        setExpandMoreInfo(prev => !prev);
    };

    const handleSaveSuccess = (updatedItem: any) => {
        if (updatedItem) setItemData(updatedItem);
        setShowEditForm(false);
    };

    const handleCloneSuccess = () => {
        setShowCloneForm(false);
        router.back();
    };

    const itemStatusStyle = getStatusStyle(itemData?.status || "Active");
    const statusColor = `${itemStatusStyle.bg} border ${itemStatusStyle.border}`;
    const statusTextColor = itemStatusStyle.text;

    return {
        itemData,
        showEditForm,
        showCloneForm,
        showMenu,
        expandMoreInfo,
        activeTab,
        setActiveTab,
        statusColor,
        statusTextColor,

        setShowEditForm,
        setShowCloneForm,
        setShowMenu,
        setExpandMoreInfo,
        setItemData,

        handleStatusToggle,
        handleDelete,
        handleOpenEdit,
        handleCloseEdit,
        handleOpenClone,
        handleCloseClone,
        handleOpenMenu,
        handleCloseMenu,
        handleNavigateBack,
        toggleExpandMoreInfo,
        handleSaveSuccess,
        handleCloneSuccess,
        router,
    };
};

export default useItemDetails;
