require("./r.js");
const b="features/quotes/";
const Q="import type { Quote } from '@/features/quotes/types/models';";
edit(b+"hooks/details/useQuoteDetails.ts",[["useRecord<any>('/api/quotes'","useRecord<{ quote?: Quote }>('/api/quotes'"]],[Q]);
edit(b+"hooks/email/useQuoteEmail.ts",[["useState<any>(() =>","useState<Quote | null>(() =>"],["(quote.customer?.contacts ?? []).map((c: any) => c.email)","(quote.customer?.contacts ?? []).map((c) => c.email)"]],[Q]);
edit(b+"hooks/list/useQuoteList.ts",[["useRecordList<any>({","useRecordList<Quote>({"],["${q.quoteNumber} ${q.referenceNumber","${q.quoteNumber ?? ''} ${q.referenceNumber"]],[Q]);
edit(b+"hooks/preview/useQuotePreviewData.ts",[["useState<any>(null);\n  const [template, setTemplate] = useState<any>(null);","useState<Quote | null>(null);\n  const [template, setTemplate] = useState<Template | Quote['template'] | null>(null);"],["const all: any[] =","const all: Template[] ="]],[Q,"import type { Template } from '@/features/templates/types/template/template';"]);
edit(b+"hooks/form/useQuoteForm/useQuoteForm.ts",[["quote.items.map((i: any) => ({","quote.items.map((i) => ({"],["customers.find((c: any) =>","customers.find((c) =>"],["(l: any) => (catalog as any[]).find((i) =>","(l) => catalog.find((i) =>"],["catalog.find((c: any) =>","catalog.find((c) =>"]]);
