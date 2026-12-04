const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Notes printed on a payment receipt: the payment's own notes, then any bank charges. */
const receiptNotes = (notes?: string | null, bankCharges?: number | string | null): string =>
  [
    escapeHtml(String(notes ?? '').trim()),
    Number(bankCharges) > 0 ? `Bank Charges: ${Number(bankCharges)}` : '',
  ]
    .filter(Boolean)
    .join('\n')
    .replace(/\r?\n/g, '<br>');

export default receiptNotes;
