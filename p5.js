require("./r.js");
edit("features/payments/types/payment/payment.ts",[
["  customerEmail?: string;\n  customer?: RawPaymentCustomer | null;","  customerEmail?: string;\n  customerAddress?: string;\n  organization?: { name?: string; logoUrl?: string } | null;\n  customer?: RawPaymentCustomer | null;"],
["  firstName?: string;\n  email?: string;\n  contacts?: { email?: string }[];\n};","  firstName?: string;\n  email?: string;\n  address?: string;\n  contacts?: { email?: string }[];\n};"],
]);
edit("features/templates/helpers/render/receipt/paymentToDocument.ts",[
["(payment: any): RenderDoc","(payment: RawPaymentDoc): RenderDoc"],
["(a: any) => ({","(a) => ({"],
["const customer = payment.customer || payment.customerId || {};","const customer = payment.customer || {};"],
],["import type { RawPaymentDoc } from '@/features/payments/types/payment/payment';"]);
edit("features/templates/helpers/render/receipt/renderReceipt.ts",[["(payment: any,","(payment: RawPaymentDoc,"]],["import type { RawPaymentDoc } from '@/features/payments/types/payment/payment';"]);
