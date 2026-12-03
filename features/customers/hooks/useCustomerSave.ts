import { useState } from 'react';
import axios from '@/lib/api';
import type { Customer } from '@/features/customers/types/customer';
import { buildCustomerFormData } from '@/features/customers/utils/formData';

// Create / update API calls for a customer (multipart form).
const useCustomerSave = () => {
    const [loading, setLoading] = useState(false);

    const send = async (
        method: 'post' | 'put',
        url: string,
        data: Partial<Customer>,
        isUpdate = false
    ) => {
        try {
            setLoading(true);
            const formData = buildCustomerFormData(data);
            const res = await axios[method](url, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            return { success: true, customer: res.data.customer };
        } catch (error: any) {
            console.error(`Failed to ${isUpdate ? 'update' : 'create'} customer:`, error);
            return { success: false, error: error.response?.data?.message || `Failed to ${isUpdate ? 'update' : 'create'} customer` };
        } finally {
            setLoading(false);
        }
    };

    const createCustomer = (data: Partial<Customer>) => send('post', '/api/customers', data);
    const updateCustomer = (id: string, data: Partial<Customer>) => send('put', `/api/customers/${id}`, data, true);

    return { loading, createCustomer, updateCustomer };
};

export default useCustomerSave;
