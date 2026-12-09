require("./r.js");
edit("features/payments/hooks/details/usePaymentDetails.ts",[
["deletePayment(paymentData.id)","deletePayment(String(paymentData?.id ?? ''))"],
["const templateObj = paymentData.templateId || null;\n            const templateConfig = (templateObj && typeof templateObj === 'object')\n                ? (templateObj.design || templateObj.config || templateObj)\n                : templateObj;","const templateObj = paymentData?.templateId || null;\n            const templateConfig = (templateObj && typeof templateObj === 'object')\n                ? (templateObj.design || templateObj.config || templateObj)\n                : null;"],
["renderReceipt(paymentData, templateConfig)","renderReceipt(paymentData ?? {}, templateConfig)"],
["paymentData.paymentNumber || 'draft'","paymentData?.paymentNumber || 'draft'"],
["paymentId: paymentData.id,","paymentId: paymentData?.id,"],
["    const customerInitial = (\n        paymentData?.customerName ||\n        paymentData?.customer?.id ||\n        \"C\"\n    )?.charAt(0).toUpperCase();","    const customerInitial = String(\n        paymentData?.customerName ||\n        paymentData?.customer?.id ||\n        \"C\"\n    ).charAt(0).toUpperCase();"],
["        (typeof paymentData?.customerId === \"object\"\n            ? paymentData?.customerId?.email ||\n              paymentData?.customerId?.contacts?.[0]?.email\n            : \"\");","        paymentData?.customer?.email ||\n        paymentData?.customer?.contacts?.[0]?.email ||\n        \"\";"],
]);
