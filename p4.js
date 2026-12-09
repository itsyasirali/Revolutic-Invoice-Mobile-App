require("./r.js");
const b="features/payments/";
edit(b+"hooks/form/usePaymentForm.ts",[["handleAppliedAmountChange = (invoiceId: string,","handleAppliedAmountChange = (invoiceId: string | number,"],["handlePayInFull = (invoiceId: string,","handlePayInFull = (invoiceId: string | number,"]]);
edit(b+"hooks/details/usePaymentDetails.ts",[["getStatusStyle(paymentData?.paymentMode)","getStatusStyle(paymentData?.paymentMode ?? '')"]]);
edit(b+"hooks/email/usePaymentEmail.ts",[["let idToUse = payment.id;","let idToUse = payment?.id;"]]);
edit(b+"hooks/preview/usePaymentPreview.ts",[["/api/payments/${payment.id}`","/api/payments/${payment?.id}`"]]);
edit(b+"components/email/PaymentEmailCompose.tsx",[["usePaymentEmail(paymentId as string, paymentData)","usePaymentEmail(paymentId as string, Array.isArray(paymentData) ? paymentData[0] : paymentData)"]]);
edit(b+"hooks/list/usePaymentList/usePaymentList.ts",[["useState<Payment | null>(null)","useState<RawPaymentDoc | null>(null)"],["const handleEditPayment = (payment: Payment)","const handleEditPayment = (payment: RawPaymentDoc)"],["import { Payment } from '@/features/payments/types/payment/payment';","import type { Payment, RawPaymentDoc } from '@/features/payments/types/payment/payment';"]]);
