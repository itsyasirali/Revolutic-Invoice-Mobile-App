import colgroupHtml from '@/features/templates/helpers/render/columns/colgroupHtml';
import headerCells from '@/features/templates/helpers/render/columns/headerCells';
import esc from '@/features/templates/helpers/render/format/esc';
import fixed from '@/features/templates/helpers/render/format/fixed';
import type { RenderColumn, RenderContext, RenderLine } from '@/features/templates/types/render';

const NAME_KEYS = ['items', 'item', 'name', 'itemName', 'product'];

const cellText = (col: RenderColumn, item: RenderLine, index: number): string => {
  switch (col.key) {
    case 'index': return String(index + 1);
    case 'items': case 'item': case 'name': case 'itemName': case 'product':
      return item.title || item.item?.name || item.name || item.itemName || '';
    case 'description': return item.description || '';
    case 'quantity': case 'qty': return fixed(item.quantity);
    case 'rate': case 'price': case 'unitPrice': return fixed(item.rate ?? item.unitPrice);
    case 'amount': case 'total': return fixed(item.amount ?? item.totalPrice);
    case 'invoiceNumber': return String(item.invoiceNumber ?? '');
    case 'invoiceAmount': return String(item.invoiceAmount ?? '');
    case 'paymentAmount': return String(item.paymentAmount ?? '');
    case 'unit': return item.unit || '';
    case 'discount': return `${item.discount || 0}%`;
    case 'tax': return `${item.tax || 0}%`;
    default: return '';
  }
};

const rowHtml = (item: RenderLine, index: number, columns: RenderColumn[], ctx: RenderContext): string => {
  const { t, fonts } = ctx;
  const desc = t.showItemDescription !== false && item.description ? String(item.description) : '';
  const cells = columns.map((c) => {
    const sub = desc && NAME_KEYS.includes(c.key)
      ? `<div class="sub" style="font-size:${Math.max(fonts.table - 1, 6)}pt">${esc(desc)}</div>`
      : '';
    return `<td style="text-align:${c.align}"><div class="cell">${esc(cellText(c, item, index))}</div>${sub}</td>`;
  });
  return `<tr style="height:${desc ? 34 : 22}pt">${cells.join('')}</tr>`;
};

/** The items table: header row (optional) and one row per item. */
const itemsHtml = (columns: RenderColumn[], ctx: RenderContext): string => {
  const { t, doc } = ctx;
  const showHeader = t.showTableHeader !== false && String(t.showTableHeader) !== 'false';
  const rows = (doc.items || []).map((item: RenderLine, i: number) => rowHtml(item, i, columns, ctx)).join('');
  return `<table class="items">${colgroupHtml(columns)}${showHeader ? `<thead><tr style="height:22pt">${headerCells(columns)}</tr></thead>` : ''}<tbody>${rows}</tbody></table>`;
};

export default itemsHtml;
