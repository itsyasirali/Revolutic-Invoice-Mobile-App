import type { PickedDocument } from '@/features/customers/types/props';
import { useState, useEffect, useMemo, useRef } from 'react';
import { Alert, TextInput } from 'react-native';
import { Customer, Contact, CustomerType } from '@/features/customers/types/customer';
import currenciesData from '@/data/CurrencyData';
import useCustomerSave from '@/features/customers/hooks/actions/useCustomerSave';
import updateCustomerInCache from '@/features/customers/hooks/list/useCustomerList/updateCustomerInCache';

const useCustomerForm = (customer?: Customer | null, onSaveSuccess?: (saved?: Customer) => void) => {
    const isEditing = !!customer;

    const [customerType, setCustomerType] = useState<CustomerType>('Business');
    const [companyName, setCompanyName] = useState('');
    const [customerName, setCustomerName] = useState('');
    const [currency, setCurrency] = useState('USD');
    const [address, setAddress] = useState('');
    const [remarks, setRemarks] = useState('');
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [savedDocs, setSavedDocs] = useState<string[]>([]);
    const [newDocs, setNewDocs] = useState<PickedDocument[]>([]);

    // Contact Input State
    const [contactFirstName, setContactFirstName] = useState('');
    const [contactLastName, setContactLastName] = useState('');
    const [contactEmail, setContactEmail] = useState('');
    const [contactPhone, setContactPhone] = useState('');

    const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
    const [currencyQuery, setCurrencyQuery] = useState('');
    const currencyInputRef = useRef<TextInput>(null);

    const { loading, createCustomer, updateCustomer } = useCustomerSave();

    // Initialize form with customer data if editing
    useEffect(() => {
        if (customer) {
            setCustomerType(customer.customerType);
            setCompanyName(customer.companyName || '');
            setCustomerName(customer.customerName || '');
            setCurrency(customer.currency || 'USD');
            setAddress(customer.address || '');
            setRemarks(customer.remarks || '');
            setContacts(customer.contacts || []);
            setSavedDocs(customer.documents || []);
        }
    }, [customer]);

    // Currency Dropdown Logic
    useEffect(() => {
        const sel = currenciesData.find((c) => c.code === currency);
        setCurrencyQuery(sel ? `${sel.code} — ${sel.name}` : '');
    }, [currency]);

    const filteredCurrencies = useMemo(() => {
        const q = currencyQuery.trim().toLowerCase();
        if (!q) return currenciesData;
        return currenciesData.filter(
            (c) => c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q)
        );
    }, [currencyQuery]);

    const handleCurrencySelect = (code: string) => {
        setCurrency(code);
        setShowCurrencyDropdown(false);
    };

    // Contact Logic
    const addContact = () => {
        if (contactFirstName || contactLastName || contactEmail || contactPhone) {
            setContacts((prev) => [
                ...prev,
                {
                    firstName: contactFirstName,
                    lastName: contactLastName,
                    email: contactEmail,
                    contact: contactPhone,
                },
            ]);
            // Reset inputs
            setContactFirstName('');
            setContactLastName('');
            setContactEmail('');
            setContactPhone('');
        }
    };

    const removeContact = (index: number) => {
        setContacts((prev) => prev.filter((_, i) => i !== index));
    };

    // Submit Logic
    const handleSubmit = async () => {
        if (!customerType) return Alert.alert('Error', 'Please select customer type');
        if (!customerName || customerName.trim().length === 0) return Alert.alert('Error', 'Customer name is required');
        if (customerType === 'Business' && !companyName) return Alert.alert('Error', 'Company name is required for business customers');


        // A contact still in the input boxes is saved too, so nothing typed is lost
        const typed = contactFirstName || contactLastName || contactEmail || contactPhone;
        const allContacts = typed
            ? [...contacts, { firstName: contactFirstName, lastName: contactLastName, email: contactEmail, contact: contactPhone }]
            : contacts;

        const emails = allContacts.map((c) => (c.email || '').trim().toLowerCase()).filter(Boolean);
        if (new Set(emails).size !== emails.length) {
            return Alert.alert('Error', 'Each contact must have a different email address');
        }

        const payload: Partial<Customer> = {
            customerType,
            companyName: customerType === 'Business' ? companyName : undefined,
            customerName,
            currency,
            address,
            remarks,
            contacts: allContacts,
        };
        const files = { added: newDocs, kept: isEditing ? savedDocs : undefined };

        let result;
        if (isEditing && customer?.id) {
            result = await updateCustomer(customer.id, payload, files);
        } else {
            result = await createCustomer(payload, files);
        }


        if (result.success) {
            if (result.customer) updateCustomerInCache(result.customer);
            Alert.alert('Success', isEditing ? 'Customer updated successfully' : 'Customer created successfully');
            if (onSaveSuccess) onSaveSuccess(result.customer);
        } else {
            Alert.alert('Error', result.error || 'Failed to save customer');
        }
    };

    const currencyOptions = useMemo(() => {
        return currenciesData.map((c) => ({
            label: `${c.code} — ${c.name}`,
            value: c.code,
            badge: c.code,
        }));
    }, []);

    const handleSelectBusiness = () => setCustomerType('Business');
    const handleSelectIndividual = () => setCustomerType('Individual');

    return {
        isEditing,
        customerType,
        companyName,
        customerName,
        currency,
        address,
        remarks,
        contacts,
        savedDocs,
        setSavedDocs,
        newDocs,
        setNewDocs,
        contactFirstName,
        contactLastName,
        contactEmail,
        contactPhone,
        loading,
        showCurrencyDropdown,
        currencyQuery,
        filteredCurrencies,
        currencyInputRef,
        currencyOptions,

        setCustomerType,
        setCompanyName,
        setCustomerName,
        setCurrency,
        setAddress,
        setRemarks,
        setContactFirstName,
        setContactLastName,
        setContactEmail,
        setContactPhone,
        setCurrencyQuery,
        setShowCurrencyDropdown,

        handleSelectBusiness,
        handleSelectIndividual,
        handleCurrencySelect,
        addContact,
        removeContact,
        handleSubmit,
    };
};

export default useCustomerForm;

