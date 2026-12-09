import { useState } from 'react';
import * as DocumentPicker from 'expo-document-picker';
import useExpenseSave from '@/features/expenses/hooks/actions/useExpenseSave';
import showToast from '@/lib/utils/toast';
import useCustomerOptions from '@/hooks/common/data/useLookups/useCustomerOptions';
import useProjectOptions from '@/hooks/common/data/useLookups/useProjectOptions';
import useExpenseCategoryOptions from '@/hooks/common/data/useLookups/useExpenseCategoryOptions';
import type { ExpenseFormProps } from '@/features/expenses/types/props';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';
import appendFile from '@/lib/utils/formData/appendFile';

const today = () => new Date().toISOString().slice(0, 10);

const useExpenseForm = ({ expense, onSuccess }: Pick<ExpenseFormProps, 'expense' | 'onSuccess'>) => {
  const isEditing = !!expense?.id;
  const { saveExpense } = useExpenseSave();
  const { options: customerOptions, customers } = useCustomerOptions();
  const { options: categoryOptions } = useExpenseCategoryOptions();

  const [expenseDate, setExpenseDate] = useState(String(expense?.expenseDate || today()).slice(0, 10));
  const [categoryName, setCategoryName] = useState<string | number>(expense?.category?.name ?? '');
  const [pickedCustomerId, setCustomerId] = useState<string | number>(expense?.customerId ?? '');
  const [projectId, setProjectId] = useState<string | number>(expense?.projectId ?? '');
  const { options: projectOptions, projects } = useProjectOptions();
  // A project expense always belongs to the project's customer.
  const customerId: string | number =
    projects.find((p) => String(p.id) === String(projectId))?.customerId ?? pickedCustomerId;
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
    (customers.find((c) => String(c.id) === String(customerId))?.currency || 'PKR');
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
      const body: Record<string, string | number | boolean | null> = {
        expenseDate,
        categoryName,
        ...(categoryName ? {} : { categoryId: null }),
        customerId: customerId || null,
        projectId: projectId || null,
        currency,
        description,
        amount: Number(amount),
        taxPercent: Number(taxPercent) || 0,
        billable,
      };
      // A receipt goes up as multipart (same fields the web form sends); otherwise plain JSON.
      let payload: FormData | typeof body = body;
      let config: { headers: Record<string, string> } | undefined;
      if (receipt || removeReceipt) {
        const form = new FormData();
        Object.entries(body).forEach(([k, v]) => {
          if (v !== null && v !== undefined && v !== '') form.append(k, String(v));
        });
        if (!projectId) form.append('projectId', ''); // lets an edit remove the project
        if (receipt) appendFile(form, 'attachment', receipt);
        if (removeReceipt && !receipt) form.append('removeAttachment', 'true');
        payload = form;
        config = { headers: { 'Content-Type': 'multipart/form-data' } };
      }
      await saveExpense(isEditing ? expense.id : undefined, payload, config);
      showToast('success', isEditing ? 'Expense updated' : 'Expense created');
      onSuccess();
    } catch (e) {
      setError(getErrorMessage(e, 'Failed to save expense'));
    } finally {
      setSaving(false);
    }
  };

  return { isEditing, customerOptions, categoryOptions, expenseDate, setExpenseDate, categoryName, setCategoryName, customerId, setCustomerId, projectId, setProjectId, projectOptions, description, setDescription, amount, setAmount, taxPercent, setTaxPercent, billable, setBillable, receipt, setReceipt, setRemoveReceipt, saving, error, existingReceipt, pickReceipt, handleSave };
};

export default useExpenseForm;
