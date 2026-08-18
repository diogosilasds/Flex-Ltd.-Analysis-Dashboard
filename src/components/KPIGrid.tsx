import React from 'react';
import { 
  DollarSign, 
  Activity, 
  RotateCcw, 
  TrendingUp, 
  ArrowUpRight,
  ShieldAlert
} from 'lucide-react';

interface KPIGridProps {
  onSelectSource: (sourceId: number) => void;
  onSelectCategory?: (category: string) => void;
}

export function KPIGrid({ onSelectSource }: KPIGridProps) {
  // Exact 4 KPIs requested:
  // 1. Receita FY2026: US$ 27,9 Bilhões
  // 2. Margem Operacional Ajustada: 6,7% (atingida com 1 ano de antecedência)
  // 3. Recompra de Ações (FY2026): US$ 944 Milhões
  // 4. Crescimento Projetado CPI (FY2028): >80%
  const kpis = [
    {
      id: "kpi-receita",
      title: "RECEITA FY2026",
      value: "US$ 27,9 Bilhões",
      badge: "Meta Consolidada",
      detail: "Soluções de datacenter e hiperescaladores (Google)",
      accentColor: "text-[#00E5FF]",
      borderColor: "border-[#1E293B] hover:border-[#00E5FF]/50",
      sources: [5, 6],
      icon: DollarSign,
      trend: "+8,2% YoY"
    },
    {
      id: "kpi-margem",
      title: "MARGEM OPERACIONAL AJUSTADA",
      value: "6,7%",
      badge: "1 Ano de Antecedência",
      detail: "Superou meta corporativa de >6,0% no Q4 FY2026",
      accentColor: "text-[#00E5FF]",
      borderColor: "border-[#1E293B] hover:border-[#00E5FF]/50",
      sources: [5, 7],
      icon: Activity,
      trend: "Recorde Histórico"
    },
    {
      id: "kpi-recompra",
      title: "RECOMPRA DE AÇÕES (FY2026)",
      value: "US$ 944 Milhões",
      badge: "Retorno Acionista",
      detail: "Fluxo de caixa livre direcionado para suporte ao LPA",
      accentColor: "text-[#00E5FF]",
      borderColor: "border-[#1E293B] hover:border-[#00E5FF]/50",
      sources: [5, 9],
      icon: RotateCcw,
      trend: "Geração de Caixa"
    },
    {
      id: "kpi-crescimento",
      title: "CRESCIMENTO PROJETADO CPI (FY2028)",
      value: ">80%",
      badge: "Infraestrutura IA",
      detail: "Refrigeração JetCool, racks de potência e Cerebras CS-3",
      accentColor: "text-[#00E5FF]",
      borderColor: "border-[#1E293B] hover:border-[#00E5FF]/50",
      sources: [10, 12],
      icon: TrendingUp,
      trend: "+65-75% em FY27"
    }
  ];

  return (
    <section className="space-y-3 2xl:space-y-4">
      <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-1">
        <h3 className="text-xs 2xl:text-sm font-mono uppercase tracking-widest text-[#8A99AD] flex items-center gap-2">
          <span className="w-2 h-2 2xl:w-2.5 2xl:h-2.5 rounded-full bg-[#00E5FF]"></span>
          Painel de Métricas Essenciais (FY2026 & Projeções)
        </h3>
        <span className="text-[10px] sm:text-[11px] 2xl:text-xs font-mono text-[#8A99AD]">
          Auditoria Form 10-K / Investor Relations
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 2xl:gap-6">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.id}
              id={`kpi-card-${index + 1}`}
              className={`bg-[#111827] border ${kpi.borderColor} rounded-xl 2xl:rounded-2xl p-4 sm:p-5 2xl:p-7 flex flex-col justify-between transition-all duration-300 group shadow-sm relative overflow-hidden`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2.5 sm:mb-3">
                  <span className="text-[10px] sm:text-[11px] 2xl:text-xs font-bold font-heading text-[#8A99AD] tracking-wider uppercase">
                    {kpi.title}
                  </span>
                  <div className="p-1.5 2xl:p-2 rounded-lg bg-[#0A0E17] text-[#00E5FF] border border-[#1E293B] flex-shrink-0">
                    <Icon size={16} className="2xl:w-5 2xl:h-5" />
                  </div>
                </div>

                <div className="text-2xl sm:text-2xl lg:text-3xl 2xl:text-4xl font-black font-mono tracking-tight text-white my-1">
                  {kpi.value}
                </div>

                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <span className="text-[9px] sm:text-[10px] 2xl:text-xs font-mono font-semibold px-2 py-0.5 rounded bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30 whitespace-nowrap">
                    {kpi.badge}
                  </span>
                  <span className="text-[10px] sm:text-[11px] 2xl:text-xs font-mono text-[#8A99AD] whitespace-nowrap">
                    {kpi.trend}
                  </span>
                </div>

                <p className="text-xs 2xl:text-sm text-[#8A99AD] mt-2.5 sm:mt-3 leading-relaxed">
                  {kpi.detail}
                </p>
              </div>

              <div className="mt-3.5 sm:mt-4 pt-3 border-t border-[#1E293B] flex items-center justify-between text-[10px] 2xl:text-xs font-mono text-[#8A99AD]">
                <span>Fontes auditadas:</span>
                <div className="flex items-center gap-1.5">
                  {kpi.sources.map((src) => (
                    <button
                      key={src}
                      onClick={() => onSelectSource(src)}
                      className="min-w-[28px] min-h-[26px] 2xl:min-w-[34px] 2xl:min-h-[30px] px-1.5 py-0.5 rounded bg-[#0A0E17] hover:bg-[#00E5FF]/20 hover:text-[#00E5FF] text-[#F4F6F8] border border-[#1E293B] transition-colors cursor-pointer text-center font-bold flex items-center justify-center"
                      title={`Ver fonte oficial [${src}]`}
                    >
                      [{src}]
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
