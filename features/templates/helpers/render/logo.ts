import IP from '@/lib/native/IP';
import esc from '@/features/templates/helpers/render/format/esc';
import type { RenderContext } from '@/features/templates/types/render';

// Bare paths come from the server's public folder.
const resolveUrl = (url: string): string => {
  const u = url.trim();
  if (/^(https?:|data:)/i.test(u)) return u;
  return `${IP}${u.startsWith('/') ? '' : '/'}${u}`;
};

const logoUrl = ({ t, doc }: RenderContext): string => {
  const raw = t.logoUrl || t.branding?.logoPreview || doc.organization?.logoUrl || '';
  return typeof raw === 'string' && raw.trim() ? resolveUrl(raw) : '';
};

/** Logo image, or the brand name and tagline when there is no logo. */
const logoHtml = (ctx: RenderContext): string => {
  const { t, doc, isReceipt, colors, margins } = ctx;
  const offset = margins.top - 35;
  const showLogo = t.showLogo !== false && String(t.showLogo) !== 'false';
  const url = showLogo ? logoUrl(ctx) : '';

  if (url) {
    const scale = isReceipt ? 0.75 : 1;
    const top = 30 + offset + (Number(t.logoMarginTop) || 0);
    const place =
      t.logoPosition === 'center'
        ? 'left:0;right:0;text-align:center;'
        : t.logoPosition === 'right'
          ? `right:${margins.right}pt;`
          : `left:${margins.left}pt;`;
    return `<div class="abs" style="top:${top}pt;${place}"><img src="${esc(url)}" style="max-width:${160 * scale}pt;max-height:${52 * scale}pt;object-fit:contain;display:block;margin:0 auto;${t.logoPosition === 'center' ? '' : 'margin:0;'}" /></div>`;
  }

  const brand = t.brandName || doc.organization?.name || '';
  const tagline = t.tagline ?? '';
  return [
    brand ? `<div class="abs" style="top:${35 + offset}pt;left:${margins.left}pt;font-size:24pt;font-weight:bold;color:${colors.text};white-space:nowrap">${esc(brand)}</div>` : '',
    tagline ? `<div class="abs" style="top:${60 + offset}pt;left:${margins.left}pt;font-size:9pt;color:${colors.text};white-space:nowrap">${esc(tagline)}</div>` : '',
  ].join('');
};

export default logoHtml;
