import { useState } from 'react';
import axios from '@/lib/api';

const useInvoiceDelete = (onSuccess?: () => void) => {
    const [deleteLoading, setDeleteLoading] = useState(false);

    const deleteInvoice = async (id: string) => {
        setDeleteLoading(true);
        try {
            await axios.delete(`/api/invoices/${id}`);
            if (onSuccess) onSuccess();
            return { success: true };
        } catch (error: any) {
            console.error('Failed to delete invoice:', error);
            return { success: false, error: error.response?.data?.message || 'Failed to delete invoice' };
        } finally {
            setDeleteLoading(false);
        }
    };

    return {
        deleteInvoice,
        deleteLoading
    };
};

export default useInvoiceDelete;
