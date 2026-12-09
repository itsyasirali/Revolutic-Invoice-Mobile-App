import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { Item, ItemType } from '@/features/items/types/items';
import axios from '@/lib/api';
import updateItemInCache from '@/features/items/hooks/list/useItemList/updateItemInCache';
import unitOptions from '@/features/items/helpers/units/unitOptions';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';

const useItemForm = (item?: Item | null, onSaveSuccess?: (item?: Item) => void) => {
    const isEditing = !!(item && item.id);

    const [type, setTypeState] = useState<ItemType>('Goods');
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [unit, setUnit] = useState('');
    const [sellingPrice, setSellingPrice] = useState('');

    const [loading, setLoading] = useState(false);

    // Initialize form
    useEffect(() => {
        if (item) {
            setTypeState(item.type || 'Goods');
            setName(item.name || '');
            setDescription(item.description || '');
            setUnit(item.unit || '');
            setSellingPrice(item.sellingPrice?.toString() || '');
        } else {
            setTypeState('Goods');
            setName('');
            setDescription('');
            setUnit('');
            setSellingPrice('');
        }
    }, [item]);

    // The unit list depends on the type; a unit from the other list is cleared.
    const setType = (next: ItemType) => {
        setTypeState(next);
        if (!unitOptions(next === item?.type ? item?.unit : null, next).includes(unit)) setUnit('');
    };

    const handleRequest = async (
        method: 'post' | 'put',
        url: string,
        data: Partial<Item>,
        isUpdate = false
    ) => {
        try {
            setLoading(true);
            const res = await axios[method](url, data);
            return { success: true, item: res.data.item };
        } catch (error) {
            console.error(`Failed to ${isUpdate ? 'update' : 'create'} item:`, error);
            return { success: false, error: getErrorMessage(error, `Failed to ${isUpdate ? 'update' : 'create'} item`) };
        } finally {
            setLoading(false);
        }
    };

    const createItem = (data: Partial<Item>) => handleRequest('post', '/api/items', data);
    const updateItem = (id: string, data: Partial<Item>) => handleRequest('put', `/api/items/${id}`, data, true);

    const handleSubmit = async () => {
        // Same rules as the web app and the API: only the name is required, the price must not be negative.
        if (!name.trim()) return Alert.alert('Error', 'Item name should not be empty');
        const price = sellingPrice.trim() ? Number(sellingPrice) : undefined;
        if (price !== undefined && Number.isNaN(price)) return Alert.alert('Error', 'Selling price must be a valid number');
        if (price !== undefined && price < 0) return Alert.alert('Error', 'Selling price must not be less than 0');

        const payload: Partial<Item> = {
            type,
            name,
            description,
            unit,
            sellingPrice: price,
        };

        let result;
        if (isEditing && item?.id) {
            result = await updateItem(item.id, payload);
        } else {
            result = await createItem(payload);
        }

        if (result.success) {
            if (result.item) updateItemInCache(result.item);
            Alert.alert('Success', isEditing ? 'Item updated successfully' : 'Item created successfully');
            if (onSaveSuccess) onSaveSuccess(result.item);
        } else {
            Alert.alert('Error', result.error || 'Failed to save item');
        }

        return result;
    };

    return {
        isEditing,
        type,
        name,
        description,
        unit,
        sellingPrice,
        loading,
        units: unitOptions(type === item?.type ? item?.unit : null, type),

        setType,
        setName,
        setDescription,
        setUnit,
        setSellingPrice,

        handleSubmit,
    };
};

export default useItemForm;
