import esc from '@/features/templates/helpers/render/format/esc';
import type { Align, RenderColumn, RenderContext } from '@/features/templates/types/render';

const headerCells = (columns: RenderColumn[]): string =>
  columns.map((c) => `<th style="text-align:${c.align}">${esc(c.label)}</th>`).join('');

export default headerCells;
