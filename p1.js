require("./r.js");
const b="features/payments/";
const R="import type { RawPaymentDoc } from '@/features/payments/types/payment/payment';";
edit(b+"types/props.ts",[["payment?: any;\n  onSave: (data: any) => Promise<any>;","payment?: RawPaymentDoc;\n  onSave: (data: RawPaymentDoc) => Promise<unknown>;"]],[R]);
edit(b+"components/details/PaymentDetail.tsx",[["(item: any, index: number)","(item, index)"]]);
edit(b+"components/list/PaymentList.tsx",[["setFilter(tab.key.toLowerCase() as any)","setFilter(tab.key.toLowerCase())"]]);
edit(b+"hooks/details/usePaymentDetails.ts",[
["useState<any>(() =>","useState<RawPaymentDoc | null>(() =>"],
["(prev: any) => ({ ...prev, ...res.data.payment })","(prev) => ({ ...prev, ...res.data.payment })"],
["async (savedPayment: any)","async (savedPayment?: RawPaymentDoc)"],
["templates.find((t: any) => t.id === dataToPass.templateId || t.id === dataToPass.templateId)","templates.find((t) => t.id === dataToPass.templateId)"],
],[R]);
edit(b+"hooks/email/usePaymentEmail.ts",[
["paymentDataParam?: any)","paymentDataParam?: RawPaymentDoc | string)"],
["useState<any>(null)","useState<RawPaymentDoc | null>(null)"],
["let paymentData: any;","let paymentData: RawPaymentDoc | undefined;"],
["customer.contacts.forEach((c: any) =>","customer.contacts.forEach((c) =>"],
["payload.templateId = payload.templateId.id || payload.templateId.id;","payload.templateId = payload.templateId.id;"],
["payload.customerId = payload.customer.id || payload.customer.id;","payload.customerId = payload.customer.id;"],
],[R]);
edit(b+"hooks/list/usePaymentList/usePaymentList.ts",[["(payment: any) => {\n        if (payment.customer)","(payment: RawPaymentDoc) => {\n        if (payment.customer)"]],[R]);
edit(b+"hooks/preview/usePaymentPreview.ts",[
["useState<any>(null);\n    const [template, setTemplate] = useState<any>(null);","useState<RawPaymentDoc | null>(null);\n    const [template, setTemplate] = useState<Template | null>(null);"],
["picked: any, chosen","picked: Template, chosen"],
["setPayment((prev: any) =>","setPayment((prev) =>"],
],[R,"import type { Template } from '@/features/templates/types/template/template';"]);
edit(b+"hooks/form/usePaymentForm.ts",[
["initialPayment?: any,\n    onSave?: (data: any) => Promise<any>,","initialPayment?: RawPaymentDoc,\n    onSave?: (data: RawPaymentDoc) => Promise<unknown>,"],
["useState<any>(null);\n    const [unpaidInvoices, setUnpaidInvoices] = useState<any[]>([]);","useState<Customer | null>(null);\n    const [unpaidInvoices, setUnpaidInvoices] = useState<RawInvoiceDoc[]>([]);"],
["invoices.filter((inv: any) =>","invoices.filter((inv: RawInvoiceDoc) =>"],
["(inv.remaining || 0) > 0","(Number(inv.remaining) || 0) > 0"],
["const selectCustomer = (customer: any)","const selectCustomer = (customer: Customer)"],
["customers.filter((c: any) => {","customers.filter((c) => {"],
["setPaymentData((prev: any) => ({ ...prev, [field]: value }))","setPaymentData((prev) => ({ ...prev, [field]: value }))"],
["const submitPayment = async (onSave?: (data: any) => Promise<any>,","const submitPayment = async (onSave?: (data: RawPaymentDoc) => Promise<unknown>,"],
["const previewPayment = async (onSave?: (data: any) => Promise<any>,","const previewPayment = async (onSave?: (data: RawPaymentDoc) => Promise<unknown>,"],
["templates.find((t: any) => t.id === paymentData.templateId || t.id === paymentData.templateId)","templates.find((t) => t.id === paymentData.templateId)"],
["const handleSelectCustomerOption = (opt: any) => {\n        const selected = customers.find((c: any) => c.id === opt.value);","const handleSelectCustomerOption = (opt: DropdownOption) => {\n        const selected = customers.find((c) => c.id === opt.value);"],
],[R,"import type { Customer } from '@/features/customers/types/customer';","import type { RawInvoiceDoc } from '@/features/invoices/types/invoice/invoice';","import type { DropdownOption } from '@/types/components/ui';"]);
