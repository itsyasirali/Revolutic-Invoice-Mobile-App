import type { Align, RenderColumn, RenderContext } from '@/features/templates/types/render';

const colgroupHtml = (columns: RenderColumn[]): string =>
  `<colgroup>${columns.map((c) => `<col style="width:${c.width}pt" />`).join('')}</colgroup>`;

export default colgroupHtml;
