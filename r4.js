require("./r.js");
const b="features/quotes/";
edit(b+"types/models.ts",[
["  template?: Record<string, unknown> | null;","  template?: Partial<Template> | null;"],
["  discountPercent?: number | string;","  discountPercent?: number | string;\n  discount?: number | string;\n  tax?: number | string;\n  convertedInvoice?: { id?: number; invoiceNumber?: string } | null;"],
],["import type { Template } from '@/features/templates/types/template/template';"]);
edit(b+"hooks/details/useQuoteDetails.ts",[
["    run(async () => {\n      await postQuoteAction(quote.id, path);","    run(async () => {\n      if (!quote) return;\n      await postQuoteAction(quote.id, path);"],
["  const handleSend = () =>\n    router.push({ pathname: '/quotes/email', params: { id: String(quote.id), record: JSON.stringify(quote) } });","  const handleSend = () =>\n    quote && router.push({ pathname: '/quotes/email', params: { id: String(quote.id), record: JSON.stringify(quote) } });"],
["    run(async () => {\n      const { uri } = await Print.printToFileAsync(await buildQuotePrint(quote));","    run(async () => {\n      if (!quote) return;\n      const { uri } = await Print.printToFileAsync(await buildQuotePrint(quote));"],
["  const handlePreview = () =>\n    router.push({ pathname: '/quotes/preview', params: { id: String(quote.id) } });","  const handlePreview = () =>\n    quote && router.push({ pathname: '/quotes/preview', params: { id: String(quote.id) } });"],
["const handleConvert = () => startConversion(`/api/quotes/${quote.id}/convert`);","const handleConvert = () => quote && startConversion(`/api/quotes/${quote.id}/convert`);"],
["  const handleCreateProject = async () => {\n    try {","  const handleCreateProject = async () => {\n    if (!quote) return;\n    try {"],
["    run(async () => {\n      const res = await cloneQuote(quote.id);","    run(async () => {\n      if (!quote) return;\n      const res = await cloneQuote(quote.id);"],
["        run(async () => {\n          await deleteQuote(quote.id);","        run(async () => {\n          if (!quote) return;\n          await deleteQuote(quote.id);"],
]);
edit(b+"components/preview/QuotePreview.tsx",[
["  const handlePDF = async () => {\n    try {","  const handlePDF = async () => {\n    if (!quote) return;\n    try {"],
["  const handleSend = () =>\n    router.push({ pathname: '/quotes/email', params: { id: String(quote.id), record: JSON.stringify(quote) } });","  const handleSend = () =>\n    quote && router.push({ pathname: '/quotes/email', params: { id: String(quote.id), record: JSON.stringify(quote) } });"],
["includes(quote.status)","includes(quote.status ?? '')"],
]);
edit(b+"hooks/preview/useQuoteTemplateChoice.ts",[["(quote?: { id: number; status: string } | null)","(quote?: { id: number; status?: string } | null)"]]);
edit(b+"helpers/quoteDocument/buildQuotePrint.ts",[["  let template = quote?.template && Object.keys(quote.template).length > 3 ? quote.template : null;","  let template: Partial<Template> | null = quote?.template && Object.keys(quote.template).length > 3 ? quote.template : null;"]]);
