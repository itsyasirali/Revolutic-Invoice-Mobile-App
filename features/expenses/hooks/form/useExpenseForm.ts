import { useState } from 'react';
import * as DocumentPicker from 'expo-document-picker';
import useExpenseSave from '@/features/expenses/hooks/actions/useExpenseSave';
import showToast from '@/lib/utils/toast';
import useCustomerOptions from '@/hooks/common/data/useLookups/useCustomerOptions';
import useExpenseCategoryOptions from '@/hooks/common/data/useLookups/useExpenseCategoryOptions';
import type { ExpenseFormProps } from '@/features/expenses/types/props';

const today = () => new Date().toISOString().slice(0, 10);

const useExpenseForm = ({ expense, onSuccess }: Pick<ExpenseFormProps, 'expense' | 'onSuccess'>) => {
  const isEditing = !!expense?.id;
  const { saveExpense } = useExpenseSave();
  const { options: customerOptions, customers } = useCustomerOptions();
  const { options: categoryOptions } = useExpenseCategoryOptions();

  const [expenseDate, setExpenseDate] = useState(String(expense?.expenseDate || today()).slice(0, 10));
  const [categoryName, setCategoryName] = useState<string | number>(expense?.category?.name ?? '');
  const [customerId, setCustomerId] = useState<string | number>(expense?.customerId ?? '');
  const [description, setDescription] = useState(expense?.description || '');
  const [amount, setAmount] = useState(expense?.amount != null ? String(expense.amount) : '');
  const [taxPercent, setTaxPercent] = useState(expense?.taxPercent != null ? String(expense.taxPercent) : '');
  const [billable, setBillable] = useState<boolean>(!!expense?.billable);
  const [receipt, setReceipt] = useState<{ uri: string; name: string; type: string } | null>(null);
  const [removeReceipt, setRemoveReceipt] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // A saved expense keeps its currency; otherwise it follows the selected customer.
  const currency: string =
    (isEditing && String(customerId) === String(expense?.customerId ?? '') ? expense?.currency : undefined) ??
    (customers.find((c: any) => String(c.id) === String(customerId))?.currency || 'PKR');
  const existingReceipt = !removeReceipt && !receipt ? expense?.attachment : null;

  const pickReceipt = async () => {
    const res = await DocumentPicker.getDocumentAsync({
      type: [
        'image/*',
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'text/csv',
        'text/plain',
      ],
      copyToCacheDirectory: true,
      multiple: false,
    });
    if (res.canceled || !res.assets?.[0]) return;
    const a = res.assets[0];
    setReceipt({ uri: a.uri, name: a.name || 'receipt', type: a.mimeType || 'application/octet-stream' });
    setRemoveReceipt(false);
  };

  const handleSave = async () => {
    if (!(Number(amount) > 0)) return setError('Enter an amount greater than 0');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(expenseDate)) return setError('Date must be YYYY-MM-DD');
    setSaving(true);
    setError(null);
    try {
      const body: Record<string, any> = {
        expenseDate,
        categoryName,
        ...(categoryName ? {} : { categoryId: null }),
        customerId: customerId || null,
        currency,
        description,
        amount: Number(amount),
        taxPercent: Number(taxPercent) || 0,
        billable,
      };
      // A receipt goes up as multipart (same fields the web form sends); otherwise plain JSON.
      let payload: any = body;
      let config: any;
      if (receipt || removeReceipt) {
        const form = new FormData();
        Object.entries(body).forEach(([k, v]) => {
          if (v !== null && v !== undefined && v !== '') form.append(k, String(v));
        });
        if (receipt) form.append('attachment', { uri: receipt.uri, name: receipt.name, type: receipt.type } as any);
        if (removeReceipt && !receipt) form.append('removeAttachment', 'true');
        payload = form;
        config = { headers: { 'Content-Type': 'multipart/form-data' } };
      }
      await saveExpense(isEditing ? expense.id : undefined, payload, config);
      showToast('success', isEditing ? 'Expense updated' : 'Expense created');
      onSuccess();
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Failed to save expense');
    } finally {
      setSaving(false);
    }
  };

  return { isEditing, customerOptions, categoryOptions, expenseDate, setExpenseDate, categoryName, setCategoryName, customerId, setCustomerId, description, setDescription, amount, setAmount, taxPercent, setTaxPercent, billable, setBillable, receipt, setReceipt, setRemoveReceipt, saving, error, existingReceipt, pickReceipt, handleSave };
};

export default useExpenseForm;
