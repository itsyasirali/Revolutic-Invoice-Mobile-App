import { useState } from 'react';
import axios from '@/lib/api';
import removeItemFromCache from '@/features/items/hooks/list/useItemList/removeItemFromCache';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';

const useItemDelete = () => {
    const [deleteLoading, setDeleteLoading] = useState(false);

    const deleteItem = async (id: string) => {
        setDeleteLoading(true);
        try {
            await axios.delete(`/api/items/${id}`);
            removeItemFromCache(id);
            setDeleteLoading(false);
            return { success: true };
        } catch (error) {
            console.error('Failed to delete item:', error);
            setDeleteLoading(false);
            return { success: false, error: getErrorMessage(error, 'Failed to delete item') };
        }
    };

    return {
        deleteItem,
        deleteLoading
    };
};

export default useItemDelete;
