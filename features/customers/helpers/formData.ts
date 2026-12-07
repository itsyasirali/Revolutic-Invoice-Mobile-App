import type { Customer } from '@/features/customers/types/customer';

const SIMPLE_FIELDS = ['customerType', 'companyName', 'customerName', 'currency', 'address', 'remarks', 'status'];

const buildCustomerFormData = (data: Partial<Customer>): FormData => {
    const formData = new FormData();

    SIMPLE_FIELDS.forEach(field => {
        if (data[field as keyof Customer]) {
            formData.append(field, data[field as keyof Customer] as string);
        }
    });

    if (data.contacts && Array.isArray(data.contacts)) {
        data.contacts.forEach((contact, index) => {
            if (contact.firstName) formData.append(`contacts[${index}].firstName`, contact.firstName);
            if (contact.lastName) formData.append(`contacts[${index}].lastName`, contact.lastName);
            if (contact.email) formData.append(`contacts[${index}].email`, contact.email);
            if (contact.contact) formData.append(`contacts[${index}].contact`, contact.contact);
        });
    }

    return formData;
};

export default buildCustomerFormData;
