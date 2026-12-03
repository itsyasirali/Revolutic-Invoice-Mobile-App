import React, { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';
import { WebView } from 'react-native-webview';
import type { DocumentPreviewProps } from '@/features/templates/types/props';

const DEFAULT_PAGE_PX = 794;

/** Shows a rendered invoice, quote or receipt scaled to fit the screen width. */
const DocumentPreview: React.FC<DocumentPreviewProps> = ({ html }) => {
  const { width } = useWindowDimensions();

  const fitted = useMemo(() => {
    const match = html.match(/<meta name="viewport" content="width=(\d+)/);
    const page = match ? Number(match[1]) : DEFAULT_PAGE_PX;
    const scale = Math.min(1, width / page);
    return html.replace(
      /<meta name="viewport"[^>]*>/,
      `<meta name="viewport" content="width=${page}, initial-scale=${scale}, minimum-scale=${scale}, maximum-scale=3, user-scalable=yes" />`,
    );
  }, [html, width]);

  return (
    <WebView
      originWhitelist={['*']}
      source={{ html: fitted }}
      style={{ flex: 1, backgroundColor: 'transparent' }}
      javaScriptEnabled
      domStorageEnabled
    />
  );
};

export default DocumentPreview;
