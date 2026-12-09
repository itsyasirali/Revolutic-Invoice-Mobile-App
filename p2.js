require("./r.js");
const b="features/payments/";
edit(b+"types/payment/payment.ts",[
["  customerId?: string | number | RawPaymentCustomer | null;\n","  customerId?: string | number | null;\n"],
["  templateId?: string | number | { id?: string | number } | null;\n  appliedInvoices?: RawAppliedInvoice[];","  templateId?: string | number | PaymentTemplateRef | null;\n  appliedInvoices?: RawAppliedInvoice[];"],
["type RawPaymentCustomer = {","/** A template saved on a payment; the styles may sit in `design` or `config` */\nexport type PaymentTemplateRef = Partial<Template> & { design?: Partial<Template>; config?: Partial<Template> };\n\n/** An invoice a payment can still be applied to */\nexport interface UnpaidInvoice {\n  id: number;\n  invoiceNumber: string;\n  dueDate: string;\n  total: number;\n  remaining: number;\n  status?: string;\n}\n\ntype RawPaymentCustomer = {"],
],["import type { Template } from '@/features/templates/types/template/template';"]);
edit(b+"hooks/form/usePaymentForm.ts",[
["useState<RawInvoiceDoc[]>([])","useState<UnpaidInvoice[]>([])"],
["response.data.invoices || response.data || [];\n                const eligible = invoices.filter((inv: RawInvoiceDoc) =>","response.data.invoices || response.data || [];\n                const eligible = invoices.filter((inv: UnpaidInvoice) =>"],
["(Number(inv.remaining) || 0) > 0","(inv.remaining || 0) > 0"],
["import type { RawInvoiceDoc } from '@/features/invoices/types/invoice/invoice';","import type { UnpaidInvoice } from '@/features/payments/types/payment/payment';"],
["initialPayment.customer?.id || initialPayment.customerId?.id || initialPayment.customerId || ''","String(initialPayment.customer?.id ?? initialPayment.customerId ?? '')"],
["initialPayment.customer?.customerName || initialPayment.customerId?.customerName || initialPayment.customerName","initialPayment.customer?.customerName || initialPayment.customerName"],
["initialPayment.customer?.email || initialPayment.customerId?.email || initialPayment.customerEmail","initialPayment.customer?.email || initialPayment.customerEmail"],
["templateId: initialPayment.templateId?.id || initialPayment.templateId || '',","templateId: String(refId(initialPayment.templateId) ?? ''),"],
],["import refId from '@/features/invoices/helpers/refId';"]);
edit(b+"hooks/email/usePaymentEmail.ts",[
["const customer = paymentData.customer || paymentData.customerId;","const customer = paymentData.customer;"],
["payload.templateId = payload.templateId.id;","payload.templateId = refId(payload.templateId);"],
],["import refId from '@/features/invoices/helpers/refId';"]);
edit(b+"components/details/PaymentDetail.tsx",[["#${paymentData.id.slice(-6)}","#${String(paymentData.id ?? '').slice(-6)}"]]);
edit(b+"hooks/details/usePaymentDetails.ts",[
["const templateObj = paymentData.templateId || null;","const templateObj = paymentData?.templateId || null;"],
["(\"C\"\n    )?.charAt(0)","(\"C\"\n    )"],
]);
