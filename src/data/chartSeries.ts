import { StockPriceItem, CapexFCFItem, SegmentRevenueItem } from '../types/financial';

export const STOCK_PRICE_CHART: StockPriceItem[] = [
  { period: 'Q1 2021', price: 17.50, pe: 11.2, event: 'Base histórica EMS' },
  { period: 'Q3 2021', price: 18.20, pe: 11.8, event: 'Recuperação pós-pandemia' },
  { period: 'Q1 2022', price: 15.40, pe: 10.5, event: 'Correção macroeconômica' },
  { period: 'Q3 2022', price: 16.80, pe: 11.0, event: 'Início da reestruturação Nextracker' },
  { period: 'Q1 2023', price: 21.90, pe: 12.0, event: 'Spin-off da Nextracker' },
  { period: 'Q3 2023', price: 26.50, pe: 12.4, event: 'Investimentos em automação' },
  { period: 'Q1 2024', price: 28.50, pe: 12.5, event: 'Início da demanda de servidores IA' },
  { period: 'Q3 2024', price: 35.80, pe: 13.9, event: 'Parcerias para energia em datacenter' },
  { period: 'Q1 2025', price: 44.20, pe: 15.1, event: 'Aceleração de contratos com hiperescaladores' },
  { period: 'Q3 2025', price: 54.00, pe: 16.5, event: 'Patamar de US$ 50/ação superado' },
  { period: 'Q4 2025', price: 72.00, pe: 20.2, event: 'Revisão positiva de guidance e JetCool' },
  { period: 'Jan 2026', price: 92.00, pe: 24.5, event: 'Rumores de cisão da divisão de energia' },
  { period: 'Mai 2026', price: 118.00, pe: 38.0, event: '★ Anúncio do Spin-off CPI & Margem de 6,7%', isInflection: true, highlight: 'Salto Vertical (+154% 12M)' },
  { period: 'Jul 2026', price: 132.24, pe: 48.5, event: '★ Parceria Cerebras CS-3 em Milpitas/CA', isInflection: true, highlight: 'Expansão 7x Capacidade IA' },
  { period: 'Ago 2026', price: 135.00, pe: 58.0, event: '★ Pico Histórico de US$ 135,00 (58x P/E)', isInflection: true, highlight: 'Múltiplos Esticados (Pico Máximo)' }
];

export const CAPEX_FCF_CHART: CapexFCFItem[] = [
  { year: 'FY2024 (Real)', capex: 540, buybacks: 680, fcf: 890, revenue: 26.4 },
  { year: 'FY2025 (Real)', capex: 590, buybacks: 810, fcf: 980, revenue: 27.1 },
  { year: 'FY2026 (Atual)', capex: 625, buybacks: 944, fcf: 1150, revenue: 27.9 },
  { year: 'FY2027 (Proj. Spin)', capex: 1500, buybacks: 450, fcf: 580, revenue: 31.5 },
  { year: 'FY2028 (Proj. Normal)', capex: 1350, buybacks: 600, fcf: 920, revenue: 35.8 },
  { year: 'FY2029 (Proj. Matur)', capex: 1100, buybacks: 850, fcf: 1450, revenue: 39.2 }
];

export const SEGMENT_REVENUE_CHART: SegmentRevenueItem[] = [
  { name: 'Cloud & Power (CPI - SpinCo)', share2026: 32, share2028Proj: 52, growthRate: '65%-80%+' },
  { name: 'Industrial & Automação', share2026: 28, share2028Proj: 21, growthRate: '4%-7%' },
  { name: 'Automotivo (RemainCo)', share2026: 22, share2028Proj: 15, growthRate: '5%-8%' },
  { name: 'Saúde & Dispositivos Médicos', share2026: 18, share2028Proj: 12, growthRate: '6%-9%' }
];
