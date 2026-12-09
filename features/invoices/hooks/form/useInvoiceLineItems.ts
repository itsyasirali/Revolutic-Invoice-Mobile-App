import type { InvoiceFormLine } from '@/features/invoices/types/invoice/form';

interface CatalogItem {
  id: string | number;
  name: string;
  description?: string;
  sellingPrice?: number;
  unit?: string;
}

/** Add, pick and edit the item rows of the invoice form */
const useInvoiceLineItems = (
  items: InvoiceFormLine[],
  setItems: (lines: InvoiceFormLine[]) => void,
  itemOptions: CatalogItem[],
) => {
  const handleItemSelect = (rowId: number, selectedItemId: string) => {
    const selected = itemOptions.find((i) => String(i.id) === String(selectedItemId));
    if (selected) {
      const updatedItems = items.map((row) => {
        if (row.id === rowId) {
          const rate = selected.sellingPrice || 0;
          const quantity = row.quantity || 1;
          return {
            ...row,
            itemId: selected.id,
            title: selected.name,
            description: selected.description || '',
            rate,
            amount: rate * quantity,
            unit: selected.unit || '',
          };
        }
        return row;
      });
      setItems(updatedItems);
    }
  };

  const handleItemChange = (rowId: number, field: string, value: string) => {
    const updatedItems = items.map((row) => {
      if (row.id === rowId) {
        const newRow = { ...row };
        if (field === 'quantity') {
          newRow.quantity = parseFloat(value) || 0;
          newRow.amount = newRow.rate * newRow.quantity;
        } else if (field === 'description') {
          newRow.description = value;
        } else if (field === 'title') {
          newRow.title = value;
        } else if (field === 'rate') {
          newRow.rate = parseFloat(value) || 0;
          newRow.amount = newRow.rate * newRow.quantity;
        } else if (field === 'unit') {
          newRow.unit = value;
        }
        return newRow;
      }
      return row;
    });
    setItems(updatedItems);
  };

  const addItemRow = () => {
    setItems([
      ...items,
      {
        id: items.length + 1,
        itemId: '',
        title: '',
        description: '',
        quantity: 1,
        rate: 0,
        amount: 0,
        unit: '',
      },
    ]);
  };

  return { handleItemSelect, handleItemChange, addItemRow };
};

export default useInvoiceLineItems;
