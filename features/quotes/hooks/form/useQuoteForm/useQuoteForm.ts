import { useState, useMemo } from 'react';
import useQuoteActions from '@/features/quotes/hooks/actions/useQuoteActions';
import showToast from '@/lib/utils/toast';
import useCustomerOptions from '@/hooks/common/data/useLookups/useCustomerOptions';
import useItemOptions from '@/hooks/common/data/useLookups/useItemOptions';
import type { Line, QuoteFormProps } from '@/features/quotes/types/props';
import emptyLine from './emptyLine';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';

const today = () => new Date().toISOString().slice(0, 10);

const num = (v: string) => (Number.isFinite(Number(v)) ? Number(v) : 0);

const useQuoteForm = ({ quote, onSuccess }: Pick<QuoteFormProps, 'quote' | 'onSuccess'>) => {
  const isEditing = !!quote?.id;
  const { customers, options: customerOptions } = useCustomerOptions();
  const { items: catalog, options: itemOptions } = useItemOptions();

  const [customerId, setCustomerId] = useState<string | number>(quote?.customerId ?? '');
  const [quoteDate, setQuoteDate] = useState(String(quote?.quoteDate || today()).slice(0, 10));
  const [expiryDate, setExpiryDate] = useState(quote?.expiryDate ? String(quote.expiryDate).slice(0, 10) : '');
  const [referenceNumber, setReferenceNumber] = useState(quote?.referenceNumber || '');
  const [lines, setLines] = useState<Line[]>(
    quote?.items?.length
      ? quote.items.map((i: any) => ({
          itemId: i.itemId ?? '',
          name: i.name || '',
          quantity: String(i.quantity ?? 1),
          rate: String(i.rate ?? ''),
        }))
      : [emptyLine()]
  );
  const [discountPercent, setDiscountPercent] = useState(quote?.discountPercent ? String(quote.discountPercent) : '');
  const [taxPercent, setTaxPercent] = useState(quote?.taxPercent ? String(quote.taxPercent) : '');
  const [shipping, setShipping] = useState(quote?.shipping && Number(quote.shipping) ? String(quote.shipping) : '');
  const [notes, setNotes] = useState(quote?.notes || '');
  const [terms, setTerms] = useState(quote?.terms || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const customer = customers.find((c: any) => String(c.id) === String(customerId));
  const currency = quote?.currency || customer?.currency || '';

  // Shipping applies only when a line is a catalog item of type Goods.
  const showShipping = lines.some(
    (l: any) => (catalog as any[]).find((i) => String(i.id) === String(l.itemId))?.type === 'Goods'
  );

  // Same math as the server (the server remains the source of truth).
  const totals = useMemo(() => {
    const sub = lines.reduce((sum, l) => sum + num(l.quantity) * num(l.rate), 0);
    const disc = (sub * Math.min(100, Math.max(0, num(discountPercent)))) / 100;
    const tax = ((sub - disc) * Math.min(100, Math.max(0, num(taxPercent)))) / 100;
    return { sub, disc, tax, total: sub - disc + tax + (showShipping ? num(shipping) : 0) };
  }, [lines, discountPercent, taxPercent, shipping, showShipping]);

  const setLine = (i: number, patch: Partial<Line>) =>
    setLines((prev) => prev.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));

  const pickItem = (i: number, itemId: string | number) => {
    const found = catalog.find((c: any) => String(c.id) === String(itemId));
    setLine(i, { itemId, name: found?.name || '', rate: found?.sellingPrice != null ? String(found.sellingPrice) : '' });
  };

  const { saveQuote } = useQuoteActions();

  const handleSave = async () => {
    if (!customerId) return setError('Select a customer');
    if (!expiryDate) return setError('Expiry date is required');
    // Skip only untouched rows; an incomplete one is reported, not silently dropped
    const valid = lines.filter((l) => l.name.trim() || l.itemId || num(l.rate) > 0);
    if (valid.length === 0) return setError('Add at least one item');
    if (valid.some((l) => !l.name.trim())) return setError('Every quote item needs a name');
    if (valid.some((l) => num(l.quantity) <= 0)) return setError('Item quantity must be greater than 0');
    setSaving(true);
    setError(null);
    try {
      const body = {
        customerId: Number(customerId),
        quoteDate,
        expiryDate,
        currency: currency || undefined,
        referenceNumber,
        items: valid.map((l) => ({
          itemId: l.itemId || null,
          name: l.name.trim(),
          quantity: num(l.quantity),
          rate: num(l.rate),
        })),
        discountPercent: num(discountPercent),
        taxPercent: num(taxPercent),
        shipping: showShipping ? num(shipping) : 0,
        notes,
        terms,
      };
      await saveQuote(isEditing ? quote.id : undefined, body);
      showToast('success', isEditing ? 'Quote updated' : 'Quote created');
      onSuccess();
    } catch (e) {
      setError(getErrorMessage(e, 'Failed to save quote'));
    } finally {
      setSaving(false);
    }
  };

  return { isEditing, customerOptions, itemOptions, customerId, setCustomerId, quoteDate, setQuoteDate, expiryDate, setExpiryDate, referenceNumber, setReferenceNumber, lines, setLines, discountPercent, setDiscountPercent, taxPercent, setTaxPercent, shipping, setShipping, notes, setNotes, terms, setTerms, saving, error, currency, showShipping, totals, setLine, pickItem, handleSave };
};

export default useQuoteForm;
