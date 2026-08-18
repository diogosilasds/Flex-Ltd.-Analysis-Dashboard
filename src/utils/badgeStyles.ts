import { MetricSeverity, FinancialDimension } from '../types/financial';
import { ReferenceType } from '../types/references';

export function getSeverityBadgeClass(severity?: MetricSeverity): string {
  switch (severity) {
    case 'critical':
      return 'bg-red-500/10 text-red-400 border-red-500/30';
    case 'warning':
      return 'bg-[#FFB300]/10 text-[#FFB300] border-[#FFB300]/30';
    case 'positive':
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    case 'neutral':
    default:
      return 'bg-[#1E293B] text-[#8A99AD] border-[#1E293B]';
  }
}

export function getDimensionBadgeClass(dimension: FinancialDimension): string {
  switch (dimension) {
    case 'Valuation':
      return 'text-[#FFB300] bg-[#FFB300]/10 border-[#FFB300]/30';
    case 'DRE / Margens':
      return 'text-[#00E5FF] bg-[#00E5FF]/10 border-[#00E5FF]/30';
    case 'Balanço & Caixa':
      return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
    case 'Governança & Spin-off':
      return 'text-purple-400 bg-purple-500/10 border-purple-500/30';
    case 'CapEx & IA':
      return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30';
    default:
      return 'text-[#8A99AD] bg-[#1E293B] border-[#1E293B]';
  }
}

export function getReferenceTypeBadgeClass(type: ReferenceType | string): string {
  switch (type) {
    case 'SEC Filing':
      return 'bg-[#00E5FF]/10 text-[#00E5FF] border-[#00E5FF]/30';
    case 'Earnings Release':
      return 'bg-[#00E5FF]/15 text-[#00E5FF] border-[#00E5FF]/30';
    case 'Market Data':
      return 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30';
    case 'Literature':
      return 'bg-[#FFB300]/10 text-[#FFB300] border-[#FFB300]/30';
    case 'Press Release':
      return 'bg-blue-500/10 text-blue-300 border-blue-500/30';
    default:
      return 'bg-[#1E293B] text-[#8A99AD] border-[#1E293B]';
  }
}
