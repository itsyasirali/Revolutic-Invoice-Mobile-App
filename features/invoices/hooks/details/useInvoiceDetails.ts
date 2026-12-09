import { useState, useEffect } from 'react';
import getInvoiceStatusStyle from '@/features/invoices/helpers/invoiceStatus/getInvoiceStatusStyle';
import axios from '@/lib/api';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Alert, useWindowDimensions } from 'react-native';
import savePDFToDevice from "@/lib/native/fileSystem/savePDFToDevice";
import useDeleteInvoices from '@/features/invoices/hooks/actions/useDeleteInvoices';
import * as Print from "expo-print";
import { renderPrint, renderDocument } from '@/features/templates/helpers/render';
import confirmDelete from '@/lib/utils/confirmDelete';
import type { RawInvoiceDoc, RawInvoiceLine } from '@/features/invoices/types/invoice/invoice';

const useInvoiceDetails = () => {
    const [downloadSuccess, setDownloadSuccess] = useState(false);
    const [downloadFileName, setDownloadFileName] = useState('');

    const { id, invoice, invoiceData: invoiceDataParam, template } = useLocalSearchParams();
    const router = useRouter();
    const { deleteInvoice } = useDeleteInvoices();

    const [invoiceData, setInvoiceData] = useState<RawInvoiceDoc>(() => {
        const passedData = invoice || invoiceDataParam;
        if (passedData) {
            try {
                const raw = Array.isArray(passedData) ? passedData[0] : passedData;
                return JSON.parse(raw);
            } catch {
                // ignore malformed param
            }
        }
        return null;
    });
    const [loading, setLoading] = useState(false);

    const [showEditForm, setShowEditForm] = useState(false);
    const [showMenu, setShowMenu] = useState(false);
    const [expandMoreInfo, setExpandMoreInfo] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            // Data already initialized from params, no need to parse again
            if (invoiceData) return;

            const passedData = invoice || invoiceDataParam;
            if (passedData) {
                try {
                    const raw = Array.isArray(passedData) ? passedData[0] : passedData;
                    const parsed = JSON.parse(raw);
                    setInvoiceData(parsed);
                    return;
                } catch {
                    // ignore malformed param
                }
            }

            // Deep link without data: load the invoice by its route id.
            const invoiceId = Array.isArray(id) ? id[0] : id;
            if (!invoiceId) return;
            try {
                const res = await axios.get(`/api/invoices/${invoiceId}`);
                if (res.data?.invoice) setInvoiceData(res.data.invoice);
            } catch (err) {
                console.error('Failed to load invoice:', err);
            }
        };
        loadData();
    }, [id, invoice, invoiceDataParam]);

    // The list copy has no write-offs, so the latest invoice is loaded when the screen opens.
    const reload = async () => {
        const invoiceId = Array.isArray(id) ? id[0] : id;
        if (!invoiceId) return;
        try {
            const res = await axios.get(`/api/invoices/${invoiceId}`);
            if (res.data?.invoice) setInvoiceData((prev: RawInvoiceDoc) => ({ ...prev, ...res.data.invoice }));
        } catch (err) {
            console.error('Failed to refresh invoice:', err);
        }
    };

    useEffect(() => {
        reload();
    }, [id]);

    const handleSaveSuccess = (updatedInvoice?: RawInvoiceDoc) => {
        setInvoiceData((prev: RawInvoiceDoc) => ({ ...prev, ...updatedInvoice }));
        setShowEditForm(false);
        Alert.alert("Success", "Invoice updated");
    };

    const handleDelete = async () => {
        if (!invoiceData) return;
        confirmDelete({
            message: "Are you sure you want to delete this invoice?",
            onConfirm: async () => {
                const result = await deleteInvoice(String(invoiceData.id));
                if (result.success) router.back();
                else Alert.alert("Error", result.error || "Delete failed");
            },
        });
        setShowMenu(false);
    };

    const handleDownloadPDF = async () => {
        setShowMenu(false);
        if (!invoiceData) return;

        try {
            setLoading(true);
            let templateData = null;

            if (template) {
                try {
                    templateData = typeof template === 'string' ? JSON.parse(template) : template;
                } catch (e) {
                    console.error("Error parsing template param:", e);
                }
            }

            if (!templateData && invoiceData.templateId) {
                if (typeof invoiceData.templateId === 'object') {
                    templateData = invoiceData.templateId;
                } else {
                    // It's an ID, fetch it
                    try {
                        const tempRes = await axios.get(`/api/templates/${invoiceData.templateId}`);
                        templateData = tempRes.data.template || tempRes.data;
                    } catch (e) {
                        console.error("Error fetching template in handleDownloadPDF:", e);
                    }
                }
            }

            // With the API call removed, strictly local usage implies we must have the object.

            const { uri } = await Print.printToFileAsync(renderPrint(invoiceData, templateData));
            const fileName = `Invoice-${invoiceData.invoiceNumber || 'draft'}.pdf`;
            const result = await savePDFToDevice(uri, fileName);
            if (result) {
                setDownloadFileName(fileName);
                setDownloadSuccess(true);
            }
        } catch (error) {
            console.error("Download PDF Error:", error);
            Alert.alert("Error", "Failed to generate PDF");
        } finally {
            setLoading(false);
        }
    };

    const handleOpenEdit = () => {
        setShowMenu(false);
        setShowEditForm(true);
    };

    const handleCloseEdit = () => {
        setShowEditForm(false);
    };

    const handleOpenMenu = () => {
        setShowMenu(true);
    };

    const handleCloseMenu = () => {
        setShowMenu(false);
    };

    const handleHideDownloadPopIn = () => {
        setDownloadSuccess(false);
    };

    const handleNavigateBack = () => {
        router.back();
    };

    const handleOpenEmail = () => {
        if (!invoiceData) return;
        setShowMenu(false);
        router.push({
            pathname: "/invoices/email",
            params: {
                invoiceId: invoiceData.id,
                invoiceData: JSON.stringify(invoiceData),
            },
        });
    };

    const handleOpenPreview = () => {
        if (!invoiceData) return;
        setShowMenu(false);
        const templateData =
            invoiceData.templateId && typeof invoiceData.templateId === "object"
                ? invoiceData.templateId
                : undefined;
        router.push({
            pathname: "/invoices/preview",
            params: {
                invoiceId: invoiceData.id,
                invoiceData: JSON.stringify(invoiceData),
                template: templateData ? JSON.stringify(templateData) : undefined,
            },
        });
    };

    const getStatusStyle = getInvoiceStatusStyle;

    const statusStyle = getInvoiceStatusStyle(invoiceData?.status);

    const customerName = invoiceData ? (
        invoiceData.customer?.customerName ||
        invoiceData.customerName ||
        invoiceData.customerName ||
        (typeof invoiceData.customerId === "object" ? invoiceData.customerId?.customerName : "Unknown")
    ) : "";

    const customerInitial = customerName ? customerName.charAt(0).toUpperCase() : "C";

    const customerEmail = invoiceData ? (
        invoiceData.customer?.contacts?.[0]?.email ||
        invoiceData.customerEmail ||
        (typeof invoiceData.customerId === "object"
            ? invoiceData.customerId?.email || invoiceData.customerId?.contacts?.[0]?.email
            : "")
    ) : "";

    return {
        invoiceData,
        reload,
        loading,
        showEditForm,
        showMenu,
        expandMoreInfo,

        // Status & Derived
        downloadSuccess,
        downloadFileName,
        statusStyle,
        customerName,
        customerInitial,
        customerEmail,

        setShowEditForm,
        setShowMenu,
        setExpandMoreInfo,
        setDownloadSuccess,

        handleSaveSuccess,
        handleDelete,
        handleDownloadPDF,
        onDownloadPress: handleDownloadPDF,
        handleOpenEdit,
        handleCloseEdit,
        handleOpenMenu,
        handleCloseMenu,
        handleHideDownloadPopIn,
        handleNavigateBack,
        handleOpenEmail,
        handleOpenPreview,
        getStatusStyle,
        router,
        width: useWindowDimensions().width
    };
};

export default useInvoiceDetails;

