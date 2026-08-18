import React from 'react';
import { 
  TrendingUp, 
  Percent, 
  DollarSign, 
  Activity 
} from 'lucide-react';
import { KPICard } from './KPICard';

interface KPIGridProps {
  onSelectSource: (sourceId: number) => void;
}

export function KPIGrid({ onSelectSource }: KPIGridProps) {
  return (
    <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 2xl:gap-7">
      
      {/* KPI Card 1: Preço da Ação & Valuation */}
      <KPICard
        icon={TrendingUp}
        iconBgColor="bg-[#00E5FF]/10"
        iconColor="text-[#00E5FF]"
        badgeText="+154% em 12M"
        badgeStyle="bg-[#00E5FF]/10 text-[#00E5FF] border-[#00E5FF]/30"
        title="Preço da Ação (Pico 2026)"
        value="US$ 135,00"
        valueColor="text-[#00E5FF]"
        contextText="Salto histórico a partir de maio/26 impulsionado pelo anúncio da cisão da unidade de IA."
        metaText="52-Wk: $28,50 – $135,00"
        sources={[1, 2]}
        onSelectSource={onSelectSource}
      />

      {/* KPI Card 2: Margem Operacional Ajustada */}
      <KPICard
        icon={Percent}
        iconBgColor="bg-emerald-500/10"
        iconColor="text-emerald-400"
        badgeText="Recorde Q4 FY26"
        badgeStyle="bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
        title="Margem Operacional"
        value="6,7%"
        valueColor="text-emerald-400"
        contextText="Superação da meta plurianual (>6,0%) com 1 ano de antecedência sobre o guidance."
        metaText="Meta batida antecipadamente"
        sources={[5, 7]}
        onSelectSource={onSelectSource}
        accentBorderHover="hover:border-emerald-500/60"
      />

      {/* KPI Card 3: Receita Líquida Consolidada */}
      <KPICard
        icon={DollarSign}
        iconBgColor="bg-blue-500/10"
        iconColor="text-blue-400"
        badgeText="Ano Fiscal 2026"
        badgeStyle="bg-blue-500/10 text-blue-400 border-blue-500/30"
        title="Receita Líquida Anual"
        value="US$ 27,9B"
        valueColor="text-white"
        contextText="Forte demanda por energia em data centers e montagem do supercomputador Cerebras CS-3."
        metaText="+8,2% YoY em Datacenters"
        sources={[5, 6]}
        onSelectSource={onSelectSource}
        accentBorderHover="hover:border-blue-500/60"
      />

      {/* KPI Card 4: Múltiplo P/E (Graham & Dodd) */}
      <KPICard
        icon={Activity}
        iconBgColor="bg-[#FFB300]/10"
        iconColor="text-[#FFB300]"
        badgeText="Alerta de Valuation"
        badgeStyle="bg-[#FFB300]/10 text-[#FFB300] border-[#FFB300]/30"
        title="Múltiplo P/E Projetado"
        value="58,0x"
        valueColor="text-[#FFB300]"
        contextText="Expansão extrema comparada à média histórica do setor de EMS (12x a 15x P/E)."
        metaText="Graham & Dodd: Sem Margem Seg."
        sources={[3, 4]}
        onSelectSource={onSelectSource}
        accentBorderHover="hover:border-[#FFB300]/60"
      />

    </div>
  );
}
