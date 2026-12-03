import { esc } from '@/features/templates/utils/render/format';
import type { Align, RenderColumn, RenderContext } from '@/features/templates/types/render';

const DEFAULT_WIDTHS: Record<string, number> = {
  index: 25, itemName: 200, items: 200, item: 200, description: 150,
  quantity: 55, qty: 55, rate: 70, price: 70, amount: 75, total: 75,
};

const parseWidth = (w: unknown, key: string, total: number): number => {
  const fallback = DEFAULT_WIDTHS[key] || 60;
  if (typeof w === 'number' && !isNaN(w) && w > 0) return w;
  if (typeof w === 'string') {
    const parsed = parseFloat(w);
    if (!isNaN(parsed) && parsed > 0) return w.endsWith('%') ? (parsed / 100) * total : parsed;
  }
  return fallback;
};

const defaultLabel = (key: string, t: Record<string, any>): string => {
  switch (key) {
    case 'index': return '#';
    case 'itemName': case 'name': case 'item': case 'items': case 'description': return t.itemsLabel ?? '';
    case 'quantity': case 'qty': return t.quantityLabel ?? '';
    case 'rate': case 'price': case 'unitPrice': return t.rateLabel ?? '';
    case 'amount': case 'total': return t.amountLabel ?? '';
    default: return key ?? '';
  }
};

/** Visible columns with widths scaled to the page width (same rules as the server PDF). */
export const buildColumns = ({ t, contentWidth }: RenderContext): RenderColumn[] => {
  let settings = t.tableColumnSettings;
  if (typeof settings === 'string') {
    try {
      settings = JSON.parse(settings);
    } catch {
      // invalid JSON: use the default columns
    }
  }

  let active: RenderColumn[];
  if (Array.isArray(settings) && settings.length > 0) {
    active = (settings as any[])
      .filter((c) => c.visible !== false && c.enabled !== false)
      .map((c) => {
        const key = String(c.columnName || c.key || '');
        const label = c.label && typeof c.label === 'string' && c.label.trim() ? c.label.trim() : defaultLabel(key, t);
        return { key, label, width: parseWidth(c.width, key, contentWidth), align: (c.alignment || c.align || 'left') as Align };
      });
  } else {
    active = [
      { key: 'index', label: '#', width: 25, align: 'left' },
      { key: 'items', label: t.itemsLabel ?? '', width: 200, align: 'left' },
      { key: 'quantity', label: t.quantityLabel ?? '', width: 55, align: 'center' },
      { key: 'rate', label: t.rateLabel ?? '', width: 70, align: 'right' },
      { key: 'amount', label: t.amountLabel ?? '', width: 75, align: 'right' },
    ];
  }

  const requested = active.reduce((sum, c) => sum + (Number(c.width) || 50), 0);
  const scale = requested > 0 ? contentWidth / requested : 1;
  return active.map((c) => ({ ...c, width: (Number(c.width) || 50) * scale }));
};

export const colgroupHtml = (columns: RenderColumn[]): string =>
  `<colgroup>${columns.map((c) => `<col style="width:${c.width}pt" />`).join('')}</colgroup>`;

export const headerCells = (columns: RenderColumn[]): string =>
  columns.map((c) => `<th style="text-align:${c.align}">${esc(c.label)}</th>`).join('');
