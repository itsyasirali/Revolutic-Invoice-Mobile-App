import { useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import * as Print from 'expo-print';
import * as FileSystem from 'expo-file-system/legacy';
import axios from '@/lib/api';
import savePDFToDevice from '@/lib/native/fileSystem/savePDFToDevice';
import getRangeBounds from '@/features/customers/helpers/statement/getRangeBounds';
import buildStatementHtml from '@/features/customers/helpers/statement/buildStatementHtml';
import type { StatementRange, StatementRow } from '@/features/customers/types/statement';
import getErrorText from '@/lib/utils/errors/getErrorText';
import type { Customer } from '@/features/customers/types/customer';

const toTime = (v: unknown) => {
  const t = new Date(v as string).getTime();
  return Number.isNaN(t) ? 0 : t;
};
const fmtDate = (t: number, fallback: string) => (t ? new Date(t).toLocaleDateString('en-GB') : fallback);

/** Loads a customer and builds the statement of account (ledger, period, PDF, email). */
const useCustomerStatement = (
  customerId: string | undefined,
  initial?: { range?: StatementRange; from?: string; to?: string }
) => {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [range, setRange] = useState<StatementRange>(initial?.range ?? 'all');
  const [from, setFrom] = useState(initial?.from ?? '');
  const [to, setTo] = useState(initial?.to ?? '');

  useEffect(() => {
    if (!customerId) return;
    axios
      .get(`/api/customers/${customerId}`)
      .then((res) => setCustomer(res.data?.customer ?? null))
      .catch((e) => console.error('Failed to load customer', e))
      .finally(() => setLoading(false));
  }, [customerId]);

  const currency: string = customer?.currency || 'PKR';
  const customerName: string = customer?.customerName || customer?.companyName || 'Customer';
  const idStr = String(customer?.id ?? '');
  // Same display code as the web: CUST-0001 style.
  const customerCode = !idStr
    ? 'CUST-0001'
    : idStr.toUpperCase().startsWith('CUST-')
      ? idStr
      : /^\d+$/.test(idStr)
        ? `CUST-${idStr.padStart(4, '0')}`
        : `CUST-${idStr.slice(0, 6).toUpperCase()}`;
  const address: string = customer?.address || '';

  const rows = useMemo<StatementRow[]>(() => {
    const invoices = customer?.invoices ?? [];
    const payments = customer?.payments ?? [];
    const entries = [
      ...invoices
        .filter((i) => !/void|draft/i.test(String(i.status || '')))
        .map((i) => ({
          id: `inv-${i.id}`,
          time: toTime(i.invoiceDate || i.date),
          date: String(i.invoiceDate || i.date || ''),
          type: 'Invoice' as const,
          reference: String(i.invoiceNumber || i.invoice || ''),
          debit: Number(i.total ?? i.totalAmount ?? i.amount) || 0,
          credit: 0,
        })),
      ...payments.map((p) => ({
        id: `pmt-${p.id}`,
        time: toTime(p.paymentDate),
        date: '',
        type: 'Payment' as const,
        reference: p.paymentNumber ? `PMT-${String(p.paymentNumber).padStart(4, '0')}` : p.referenceNo || 'Payment',
        debit: 0,
        credit: Number(p.amountReceived ?? p.amount) || 0,
      })),
    ].sort((a, b) => a.time - b.time);

    const ledger = entries.reduce<StatementRow[]>((acc, e) => {
      const previous = acc.length ? acc[acc.length - 1].balance : 0;
      acc.push({ ...e, date: fmtDate(e.time, e.date), balance: previous + e.debit - e.credit });
      return acc;
    }, []);

    const { start, end } = getRangeBounds(range, from, to);
    if (start === null && end === null) return ledger;
    const inRange = ledger.filter((r) => (start === null || r.time >= start) && (end === null || r.time <= end));
    if (start === null) return inRange;
    const before = ledger.filter((r) => r.time < start);
    const opening: StatementRow = {
      id: 'opening',
      time: start,
      date: fmtDate(start, ''),
      type: 'Opening Balance',
      reference: '',
      debit: 0,
      credit: 0,
      balance: before.length ? before[before.length - 1].balance : 0,
    };
    return [opening, ...inRange];
  }, [customer, range, from, to]);

  const totals = useMemo(
    () => ({
      invoiced: rows.reduce((s, r) => s + r.debit, 0),
      paid: rows.reduce((s, r) => s + r.credit, 0),
      balance: rows.length ? rows[rows.length - 1].balance : 0,
    }),
    [rows]
  );

  const hasData = rows.some((r) => r.type !== 'Opening Balance' || r.balance !== 0);

  const periodLabel = useMemo(() => {
    const { start, end } = getRangeBounds(range, from, to);
    if (start === null && end === null) return 'All time';
    const f = (t: number) => new Date(t).toLocaleDateString('en-GB');
    return `${start !== null ? f(start) : 'Beginning'} - ${f(end ?? Date.now())}`;
  }, [range, from, to]);

  const safeName = customerName.replace(/[^\w\- ]+/g, '').trim() || 'Customer';
  const filename = `Statement - ${safeName}.pdf`;

  const buildPdf = async () => {
    const html = buildStatementHtml({
      customerName,
      customerId: customerCode,
      address,
      currency,
      periodLabel,
      rows,
      totals,
    });
    return Print.printToFileAsync({ html, width: 595, height: 842 });
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const { uri } = await buildPdf();
      await savePDFToDevice(uri, filename);
    } catch (e) {
      Alert.alert('Error', getErrorText(e, 'Failed to create the statement PDF'));
    } finally {
      setDownloading(false);
    }
  };

  const sendEmail = async (payload: { to: string[]; cc: string[]; bcc: string[]; subject: string; message: string }) => {
    const { uri } = await buildPdf();
    const pdfBase64 = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
    await axios.post(`/api/customers/${customerId}/statement/send`, {
      ...payload,
      filename,
      pdfBase64,
      balance: totals.balance,
      currency,
    });
  };

  return {
    customer, loading, rows, hasData, totals, currency, customerName, periodLabel, downloading,
    range, setRange, from, setFrom, to, setTo, handleDownload, sendEmail,
  };
};

export default useCustomerStatement;
