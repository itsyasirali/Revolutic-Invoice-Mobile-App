import esc from '@/features/templates/helpers/render/format/esc';
import type { RenderContext } from '@/features/templates/types/render';

/** Notes block and the bank details rows below it. */
const notesHtml = ({ t, colors, fonts, notesText, bankRows, showNotes, showBank }: RenderContext): string => {
  const notes = showNotes
    ? `<div class="notes"><div style="font-size:${fonts.base + 2}pt;font-weight:bold;color:${colors.text}">${esc(t.notesLabel ?? '')}</div><div style="margin-top:5pt;min-height:${showBank ? 25 : 80}pt;font-size:9pt;line-height:1.15;white-space:pre-wrap;color:${colors.text}">${esc(notesText)}</div></div>`
    : '';

  const bank = showBank
    ? `<div class="bank" style="font-size:${fonts.detailLabel}pt;color:${colors.text}">${bankRows
        .map((r) => `<div class="bank-row"><span class="bank-key">${esc(r.key)}:</span><span class="bank-val">${esc(r.value)}</span></div>`)
        .join('')}</div>`
    : '';

  return notes + bank;
};

export default notesHtml;
