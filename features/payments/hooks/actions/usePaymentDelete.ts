import { useState, useCallback } from 'react';
import axios from '@/lib/api';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';

const usePaymentDelete = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const deletePayment = useCallback(async (id: string) => {
        if (!id) return { success: false, error: 'No payment ID' };

        try {
            setLoading(true);
            setError(null);
            // Use relative path with configured axios (baseURL handles IP)
            await axios.delete(`/api/payments/${id}`);
            return { success: true };
        } catch (err) {
            console.error('Error deleting payment:', err);
            const errorMessage = getErrorMessage(err, 'Failed to delete payment');
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    }, []);

    return { deletePayment, loading, error };
};

export default usePaymentDelete;
