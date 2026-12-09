import { useEffect, useState } from 'react';
import axios from '@/lib/api';
import type { Quote } from '@/features/quotes/types/models';
import type { Template } from '@/features/templates/types/template/template';

const useQuotePreviewData = (quoteId: string | number) => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [template, setTemplate] = useState<Template | Quote['template'] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await axios.get(`/api/quotes/${quoteId}`);
        const q = res.data?.quote;
        if (!alive) return;
        setQuote(q);
        let tpl = q?.template && Object.keys(q.template).length > 3 ? q.template : null;
        if (!tpl) {
          // Same fallback as the web: the default template, else the first one.
          const list = await axios.get('/api/templates');
          const all: Template[] = list.data?.templates ?? list.data ?? [];
          tpl = all.find((t) => t.isDefault) || all[0] || null;
        }
        if (alive) setTemplate(tpl);
      } catch (e) {
        console.error('Failed to load quote preview', e);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [quoteId]);

  return { quote, template, loading };
};

export default useQuotePreviewData;
