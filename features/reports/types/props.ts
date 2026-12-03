export interface Bar {
  key: string;
  name: string;
  color: string;
}

export interface MonthChartProps {
  months: Record<string, any>[];
  bars: Bar[];
  currency: string;
  hideLegend?: boolean;
}
