import { IP } from "@/utils/IP";

// Page settings and styles shared by the invoice and payment documents.

export const getDocumentSettings = (config: any) => {
  const primaryColor = config.primaryColor || '#1AA3FF';

  // Paper Size Dimensions (mm)
  const paperSizes: Record<string, { width: string; height: string }> = {
    'A4': { width: '210mm', height: '297mm' },
    'A5': { width: '148mm', height: '210mm' },
    'Letter': { width: '216mm', height: '279mm' },
  };
  const size = paperSizes[config.paperSize || 'A4'] || paperSizes['A4'];

  return {
    // Colors
    primaryColor,
    secondaryColor: config.secondaryColor || '#075056',
    accentColor: config.accentColor || '#FBBF24',
    textColor: config.textColor || '#1f2937',
    backgroundColor: config.backgroundColor || '#ffffff',
    borderColor: config.borderColor || '#e5e7eb',
    footerBgColor: config.footerBackgroundColor || '#f9fafb',
    tableHeaderBgColor: config.tableHeaderBgColor || primaryColor,
    tableHeaderTextColor: config.tableHeaderTextColor || '#ffffff',
    tableRowColor: config.tableRowColor || '#fffbeb',
    tableAltRowColor: config.tableAltRowColor || '#ffffff',
    // Typography
    fontFamily: config.fontFamily || 'Helvetica',
    fontSize: config.fontSize || 9,
    headingFontSize: config.headingFontSize || 24,
    labelFontSize: config.labelFontSize || 9,
    tableFontSize: config.tableFontSize || 9,
    // Margins (inches to approx px at 96dpi)
    marginTop: (config.margins?.top || 0.5) * 96,
    marginBottom: (config.margins?.bottom || 0.5) * 96,
    marginLeft: (config.margins?.left || 0.5) * 96,
    marginRight: (config.margins?.right || 0.5) * 96,
    size,
    // Viewport width in px (1mm approx 3.78px at 96dpi)
    numericWidth: Math.round(parseFloat(size.width.replace('mm', '')) * 3.78),
    // Branding
    logoUrl:
      config.branding?.logoPreview ||
      (config.logoUrl
        ? config.logoUrl.startsWith("http")
          ? config.logoUrl
          : `${IP}${config.logoUrl}`
        : null),
    logoPosition: config.logoPosition || 'left',
    logoWidth: config.logoWidth || 150,
    showLogo: config.showLogo !== false,
  };
};

/** Page, print and optional top-bar CSS. */
export const documentPageStyles = (config: any, s: ReturnType<typeof getDocumentSettings>) => `
  @page { margin: 0; size: ${config.paperSize || 'A4'} ${config.orientation || 'portrait'}; }
  body { font-family: '${s.fontFamily}', Helvetica, sans-serif; margin: 0; padding: 0; background-color: #f3f4f6; color: ${s.textColor}; font-size: ${s.fontSize}px; overflow: hidden; }

  .page-container {
    background-color: ${s.backgroundColor};
    width: ${s.size.width};
    height: ${s.size.height};
    position: relative;
    margin: 0 auto;
    box-shadow: none;
    display: flex;
    flex-direction: column;
    padding-top: ${s.marginTop}px;
    padding-bottom: ${s.marginBottom}px;
    padding-left: ${s.marginLeft}px;
    padding-right: ${s.marginRight}px;
    box-sizing: border-box;
    overflow: hidden;
  }

  /* Remove padding when printing/generating PDF */
  @media print {
    .page-container {
      padding: 20px 0 0 0;
    }
    .footer-section {
      padding-left: 0 !important;
      padding-right: 0 !important;
      margin-left: 0;
      margin-right: 0;
    }
    .top-bar {
      margin-left: 0 !important;
      margin-right: 0 !important;
      margin-top: 0 !important;
    }
  }

  /* Header (Top Bar) Option */
  .top-bar {
    background-color: ${config.headerBackgroundColor || 'transparent'};
    text-align: ${config.headerAlignment || 'center'};
    padding: 10px;
    margin-left: -${s.marginLeft}px;
    margin-right: -${s.marginRight}px;
    margin-top: -${s.marginTop}px; /* Pull up to edge */
    margin-bottom: 20px;
    font-weight: ${config.headerFontWeight || 'bold'};
    font-size: ${config.headerFontSize || 14}px;
  }
`;
