import type { RenderContext } from '@/features/templates/types/render';

const pageCss = (ctx: RenderContext, top: number): string => {
  const { paper, colors, fonts, contentWidth, margins } = ctx;
  return `
  @page { size: ${paper.width}pt ${paper.height}pt; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #ffffff; }
  body { font-family: Helvetica, Arial, sans-serif; font-size: ${fonts.base}pt; color: ${colors.text}; }
  .page { position: relative; width: ${paper.width}pt; min-height: ${paper.height}pt; display: flex; flex-direction: column; background: #ffffff; margin: 0 auto; }
  .abs { position: absolute; line-height: 1.15; }
  .body { flex: 1; padding: ${top}pt ${margins.right}pt ${margins.bottom}pt ${margins.left}pt; }
  .detail-row { display: flex; justify-content: space-between; align-items: flex-start; }
  table.items { width: ${contentWidth}pt; table-layout: fixed; border-collapse: collapse; border: 1px solid ${colors.border}; font-size: ${fonts.table}pt; }
  table.items th { background: ${colors.tableHeaderBg}; color: ${colors.tableHeaderText}; font-weight: bold; padding: 0 5pt; vertical-align: middle; }
  table.items td { border: 1px solid ${colors.border}; padding: 0 5pt; vertical-align: middle; color: ${colors.text}; background: ${colors.row}; }
  .cell, .sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .totals { width: 200pt; margin: 12pt 0 0 auto; }
  .total-row { display: flex; justify-content: space-between; align-items: center; color: ${colors.text}; }
  .balance { display: flex; justify-content: space-between; align-items: center; padding: 0 5pt 0 10pt; margin-bottom: 14pt; }
  .notes { width: ${Math.min(490, contentWidth)}pt; margin-top: 4pt; }
  .bank { width: ${Math.min(330, contentWidth)}pt; margin-top: 5pt; }
  .bank-row { display: flex; margin-bottom: 4pt; }
  .bank-key { width: 150pt; padding-right: 8pt; }
  .bank-val { flex: 1; }
  .footer { margin-top: auto; height: 35pt; padding-top: 12pt; text-align: center; font-size: 9pt; }
  `;
};

export default pageCss;
