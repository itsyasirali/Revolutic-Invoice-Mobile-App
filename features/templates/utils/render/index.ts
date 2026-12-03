import { buildContext } from '@/features/templates/utils/render/context';
import { buildColumns } from '@/features/templates/utils/render/columns';
import { headerHtml, tableTop } from '@/features/templates/utils/render/header';
import { logoHtml } from '@/features/templates/utils/render/logo';
import { itemsHtml } from '@/features/templates/utils/render/items';
import { totalsHtml } from '@/features/templates/utils/render/totals';
import { notesHtml } from '@/features/templates/utils/render/notes';
import { footerHtml } from '@/features/templates/utils/render/footer';
import { pageCss } from '@/features/templates/utils/render/styles';
import type { PrintOptions, RenderDoc, RenderTemplate } from '@/features/templates/types/render';

/** Invoice, quote or receipt as one HTML page laid out like the server PDF. */
export const renderPrint = (doc: RenderDoc, template?: RenderTemplate | null): PrintOptions => {
  const ctx = buildContext(doc, template);
  const columns = buildColumns(ctx);
  const top = tableTop(ctx);
  const pxWidth = Math.round((ctx.paper.width * 96) / 72);

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=${pxWidth}, user-scalable=yes" />
<style>${pageCss(ctx, top)}</style>
</head>
<body>
<div class="page">
${logoHtml(ctx)}
${headerHtml(ctx)}
<div class="body">
${itemsHtml(columns, ctx)}
${totalsHtml(ctx)}
${notesHtml(ctx)}
</div>
${footerHtml(ctx)}
</div>
</body>
</html>`;

  return { html, width: ctx.paper.width, height: ctx.paper.height };
};

export const renderDocument = (doc: RenderDoc, template?: RenderTemplate | null): string =>
  renderPrint(doc, template).html;
