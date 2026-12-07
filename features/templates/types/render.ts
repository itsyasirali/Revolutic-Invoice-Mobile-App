export type RenderTemplate = Record<string, any>;
export type RenderDoc = Record<string, any>;

export type Align = 'left' | 'center' | 'right' | 'justify';

export interface RenderColors {
  primary: string;
  accent: string;
  number: string;
  tableHeaderBg: string;
  tableHeaderText: string;
  balanceText: string;
  text: string;
  row: string;
  border: string;
  footerBg: string;
}

export interface RenderFonts {
  base: number;
  heading: number;
  label: number;
  table: number;
  subheading: number;
  detailLabel: number;
  detailValue: number;
  billToName: number;
  billToAddress: number;
}

export interface RenderColumn {
  key: string;
  label: string;
  width: number;
  align: Align;
}

export interface RenderBankRow {
  key: string;
  value: string;
}

export interface RenderContext {
  doc: RenderDoc;
  t: RenderTemplate;
  colors: RenderColors;
  fonts: RenderFonts;
  paper: { width: number; height: number };
  contentWidth: number;
  /** Page margins in points, from the template */
  margins: { top: number; bottom: number; left: number; right: number };
  isReceipt: boolean;
  money: (amount: unknown) => string;
  previousRemaining: number;
  subTotal: number;
  shipping: number;
  discountPercent: number;
  taxPercent: number;
  total: number;
  writeOff: number;
  balanceDue: number;
  notesText: string;
  bankRows: RenderBankRow[];
  showBank: boolean;
  showNotes: boolean;
}

export interface PrintOptions {
  html: string;
  width: number;
  height: number;
}
