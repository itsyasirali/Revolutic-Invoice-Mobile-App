export type PaperSize = 'A4' | 'A5' | 'Letter';

export type Orientation = 'Portrait' | 'Landscape';

export type BorderStyle = 'none' | 'solid' | 'dashed' | 'dotted';

export type FontWeight = 'normal' | 'bold' | 'light';

export type Alignment = 'left' | 'center' | 'right';

export type LayoutStyle = 'compact' | 'spacious' | 'custom';

export type ContentAlignment = 'left' | 'center' | 'justify';

export type PaymentStubPosition = 'bottom' | 'separatePage';

export type ColumnName = 'index' | 'itemName' | 'description' | 'quantity' | 'unit' | 'rate' | 'amount';

export interface TemplateMargins {
    top: number;
    bottom: number;
    left: number;
    right: number;
}

export interface TableColumnSetting {
    columnName: ColumnName;
    visible: boolean;
    width: string;
    alignment: Alignment;
}
