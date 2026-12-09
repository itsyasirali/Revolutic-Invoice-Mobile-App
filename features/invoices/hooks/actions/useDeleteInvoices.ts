import { useState } from 'react';
import axios from '@/lib/api';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';

const useDeleteInvoices = (onSuccess?: () => void) => {
    const [deleteLoading, setDeleteLoading] = useState(false);

    const deleteInvoice = async (id: string) => {
        setDeleteLoading(true);
        try {
            await axios.delete(`/api/invoices/${id}`);
            if (onSuccess) onSuccess();
            return { success: true };
        } catch (error) {
            console.error('Failed to delete invoice:', error);
            return { success: false, error: getErrorMessage(error, 'Failed to delete invoice') };
        } finally {
            setDeleteLoading(false);
        }
    };

    return {
        deleteInvoice,
        deleteLoading
    };
};

export default useDeleteInvoices;
