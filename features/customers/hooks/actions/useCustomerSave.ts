import type { PickedDocument } from '@/features/customers/types/props';
import { useState } from 'react';
import axios from '@/lib/api';
import type { Customer } from '@/features/customers/types/customer';
import buildCustomerFormData from '@/features/customers/helpers/formData';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';
import appendFile from '@/lib/utils/formData/appendFile';

// Create / update API calls for a customer (multipart form).
const useCustomerSave = () => {
    const [loading, setLoading] = useState(false);

    const send = async (
        method: 'post' | 'put',
        url: string,
        data: Partial<Customer>,
        files?: { added: PickedDocument[]; kept?: string[] },
        isUpdate = false
    ) => {
        try {
            setLoading(true);
            const formData = buildCustomerFormData(data);
            if (files?.kept) formData.append('existingDocuments', JSON.stringify(files.kept));
            files?.added.forEach((doc) => appendFile(formData, 'documents', doc));
            const res = await axios[method](url, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            return { success: true, customer: res.data.customer };
        } catch (error) {
            console.error(`Failed to ${isUpdate ? 'update' : 'create'} customer:`, error);
            return { success: false, error: getErrorMessage(error, `Failed to ${isUpdate ? 'update' : 'create'} customer`) };
        } finally {
            setLoading(false);
        }
    };

    const createCustomer = (data: Partial<Customer>, files?: { added: PickedDocument[] }) => send('post', '/api/customers', data, files);
    const updateCustomer = (id: string, data: Partial<Customer>, files?: { added: PickedDocument[]; kept?: string[] }) =>
        send('put', `/api/customers/${id}`, data, files, true);

    return { loading, createCustomer, updateCustomer };
};

export default useCustomerSave;
