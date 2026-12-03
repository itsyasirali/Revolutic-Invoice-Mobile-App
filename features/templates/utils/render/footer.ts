import { esc } from '@/features/templates/utils/render/format';
import type { RenderContext } from '@/features/templates/types/render';

export const footerHtml = ({ t, colors }: RenderContext): string =>
  t.showFooter === false || !t.footerText
    ? ''
    : `<div class="footer" style="background:${colors.footerBg};border-top:1px solid ${colors.border};color:${colors.text}">${esc(t.footerText)}</div>`;
