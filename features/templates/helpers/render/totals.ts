import esc from '@/features/templates/helpers/render/format/esc';
import type { RenderContext } from '@/features/templates/types/render';

const line = (label: string, value: string, size: number, height: number, extra = ''): string =>
  `<div class="total-row" style="height:${height}pt;font-size:${size}pt;${extra}"><span>${esc(label)}</span><span>${esc(value)}</span></div>`;

/** Subtotal, shipping, previous due, write-off, total and the balance due box. */
const totalsHtml = (ctx: RenderContext): string => {
  const { t, colors, fonts, money } = ctx;
  const out: string[] = [];

  if (t.showSubtotal !== false) out.push(line(t.subtotalLabel ?? '', money(ctx.subTotal), fonts.base + 1, 20));
  const discount = (ctx.subTotal * ctx.discountPercent) / 100;
  if (discount > 0) out.push(line(`Discount (${ctx.discountPercent}%)`, `-${money(discount)}`, fonts.base + 1, 20));
  if (ctx.taxPercent > 0) {
    out.push(line(`Tax (${ctx.taxPercent}%)`, money(((ctx.subTotal - discount) * ctx.taxPercent) / 100), fonts.base + 1, 20));
  }
  if (ctx.shipping > 0) out.push(line('Shipping', money(ctx.shipping), fonts.base + 1, 20));
  if (ctx.adjustment !== 0) out.push(line('Adjustment', money(ctx.adjustment), fonts.base + 1, 20));

  out.push(`<div style="border-top:1px solid ${colors.border};margin-top:-3pt;height:3pt"></div>`);

  if (t.showPreviousDue !== false && ctx.previousRemaining > 0) {
    out.push(line(t.previousDueLabel ?? '', money(ctx.previousRemaining), fonts.base, 25, 'padding-top:3pt'));
  }
  if (ctx.writeOff > 0) out.push(line('Write Off', `-${money(ctx.writeOff)}`, fonts.base, 25, 'padding-top:3pt'));
  if (t.showTotal !== false) {
    out.push(line(t.totalLabel ?? '', money(ctx.total + ctx.previousRemaining), fonts.label + 1, 22, 'font-weight:bold'));
  }

  out.push(
    `<div class="balance" style="height:26pt;background:${colors.accent};color:${colors.balanceText};font-weight:bold;font-size:${fonts.label}pt"><span>${esc(t.balanceDueLabel ?? '')}</span><span style="font-size:${fonts.label + 2}pt">${esc(money(ctx.balanceDue))}</span></div>`,
  );

  return `<div class="totals">${out.join('')}</div>`;
};

export default totalsHtml;
