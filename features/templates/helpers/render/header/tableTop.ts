import { HEADER_ROW_H, HEADER_Y, TABLE_MIN_TOP } from '@/features/templates/helpers/render/constants';
import type { RenderContext } from '@/features/templates/types/render';

/** Where the items table starts (below the detail rows). */
const tableTop = ({ t, margins }: RenderContext): number => {
  const currentY = HEADER_Y + (t.showInvoiceDate !== false ? HEADER_ROW_H : 0);
  return Math.max(TABLE_MIN_TOP, currentY + 25) + margins.top - 35;
};

export default tableTop;
