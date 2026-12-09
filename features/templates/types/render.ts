type BankAccountSetting = { isDefault?: boolean; details?: { key?: string; value?: string }[] };

/** Template fields the renderer reads; saved templates may carry more and any may be missing */
export interface RenderTemplate {
  amountLabel?: string;
  balanceDueLabel?: string;
  billToLabel?: string;
  brandName?: string;
  branding?: { logoPreview?: string } | null;
  dueDateLabel?: string;
  footerText?: string;
  invoiceDateLabel?: string;
  invoiceLabel?: string;
  itemsLabel?: string;
  logoMarginTop?: number | string;
  logoPosition?: string;
  logoPreview?: string;
  logoUrl?: string;
  notesLabel?: string;
  previousDueLabel?: string;
  quantityLabel?: string;
  rateLabel?: string;
  showDueDate?: boolean;
  showFooter?: boolean;
  showInvoiceDate?: boolean;
  showItemDescription?: boolean;
  showLogo?: boolean;
  showPreviousDue?: boolean;
  showSubtotal?: boolean;
  showTableHeader?: boolean;
  showTotal?: boolean;
  subtotalLabel?: string;
  tagline?: string;
  termsLabel?: string;
  totalLabel?: string;
  id?: string | number;
  paperSize?: string;
  orientation?: string;
  margins?: { top?: number | string; bottom?: number | string; left?: number | string; right?: number | string };
  fontSize?: number | string;
  headingFontSize?: number | string;
  labelFontSize?: number | string;
  tableFontSize?: number | string;
  subheadingFontSize?: number | string;
  invoiceDetailLabelFontSize?: number | string;
  invoiceDetailValueFontSize?: number | string;
  billToNameFontSize?: number | string;
  billToAddressFontSize?: number | string;
  primaryColor?: string;
  accentColor?: string;
  invoiceNumberColor?: string;
  tableHeaderBgColor?: string;
  tableHeaderTextColor?: string;
  balanceDueTextColor?: string;
  showBankAccount?: boolean;
  showNotes?: boolean;
  bankAccounts?: BankAccountSetting[];
  tableColumnSettings?: unknown;
}

export interface RenderLine {
  item?: { name?: string } | null;
  itemName?: string;
  unitPrice?: number | string;
  totalPrice?: number | string;
  discount?: number | string;
  tax?: number | string;
  invoiceNumber?: string;
  invoiceAmount?: string;
  paymentAmount?: string;
  title?: string;
  name?: string;
  description?: string;
  quantity?: number | string;
  rate?: number | string;
  amount?: number | string;
  unit?: string;
}

/** Document the renderer prints: an invoice, or a payment shaped like one */
export interface RenderDoc {
  invoiceNumber?: string;
  invoiceDate?: string;
  dueDate?: string | null;
  formattedDueDate?: string;
  isReceipt?: boolean;
  customer?: { customerName?: string; companyName?: string; firstName?: string; address?: string } | null;
  customerName?: string;
  customerAddress?: string;
  organization?: { name?: string; logoUrl?: string } | null;
  currency?: string;
  subTotal?: number | string;
  shipping?: number | string;
  discountPercent?: number | string;
  taxPercent?: number | string;
  total?: number | string;
  previousRemaining?: number | string;
  notes?: string;
  items?: RenderLine[];
  writeOffs?: { reversedAt?: string | null; amount?: number | string }[];
  bankDetails?: { details?: { key?: string; value?: string }[] } | null;
}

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

export interface RenderColumnSetting {
  columnName?: string;
  key?: string;
  label?: unknown;
  width?: number | string;
  alignment?: string;
  align?: string;
  visible?: boolean;
  enabled?: boolean;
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
