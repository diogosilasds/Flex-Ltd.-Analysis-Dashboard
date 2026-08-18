export type FinancialDimension = 
  | 'Valuation' 
  | 'DRE / Margens' 
  | 'Balanço & Caixa' 
  | 'Governança & Spin-off' 
  | 'CapEx & IA';

export type MetricSeverity = 'critical' | 'positive' | 'warning' | 'neutral';

export interface VerifiedDataItem {
  id: string;
  category: string;
  dataPoint: string;
  highlightValue: string;
  explanation: string;
  sources: number[];
  severity?: MetricSeverity;
  financialDimension: FinancialDimension;
}

export interface StockPriceItem {
  period: string;
  price: number;
  pe: number;
  event: string;
  isInflection?: boolean;
  highlight?: string;
}

export interface StatementRow {
  item: string;
  value: string;
  note?: string;
  category?: string;
}

export interface KeyRatioItem {
  name: string;
  value: string;
  standard: string;
  status: string;
}

export interface BalanceSheetData {
  fiscalYear: string;
  currency: string;
  incomeStatement: StatementRow[];
  balanceSheet: StatementRow[];
  keyRatios: KeyRatioItem[];
}

export interface CapexFCFItem {
  year: string;
  capex: number;
  buybacks: number;
  fcf: number;
  revenue: number;
}

export interface SegmentRevenueItem {
  name: string;
  share2026: number;
  share2028Proj: number;
  growthRate: string;
}
