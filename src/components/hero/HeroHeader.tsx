import React from 'react';
import { ArrowUpRight, Download, FileSpreadsheet } from 'lucide-react';

interface HeroHeaderProps {
  onOpenExport: () => void;
  onOpenBalanceSheet: () => void;
}

export function HeroHeader({ onOpenExport, onOpenBalanceSheet }: HeroHeaderProps) {
  return (
    <section id="hero-section" className="relative rounded-2xl bg-gradient-to-b from-[#111827] to-[#0A0E17] border border-[#1E293B] p-4 sm:p-8 lg:p-10 2xl:p-14 shadow-2xl overflow-hidden">
      {/* Subtle Ambient Radial Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#00E5FF]/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Row: Left Monochrome Logo & Right Ticker Price */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-5 sm:gap-6 pb-6 sm:pb-8 border-b border-[#1E293B]">
        
        {/* Canto superior esquerdo: Logotipo da Flex Ltd. em versão monocromática branca */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 2xl:w-18 2xl:h-18 bg-white text-[#0A0E17] rounded-md sm:rounded-lg flex items-center justify-center font-black text-xl sm:text-2xl 2xl:text-3xl font-heading shadow-md tracking-tighter flex-shrink-0">
            flx
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg sm:text-2xl 2xl:text-3xl font-black uppercase tracking-wider text-white font-heading">
                FLEX LTD.
              </h2>
              <span className="text-[9px] sm:text-[10px] 2xl:text-xs font-mono px-2 py-0.5 rounded bg-[#1E293B] text-[#8A99AD] uppercase font-semibold whitespace-nowrap">
                Tier-1 EMS / AI Pure-Play Spin-off
              </span>
            </div>
            <p className="text-[11px] sm:text-xs 2xl:text-sm text-[#8A99AD] font-mono mt-0.5">
              Relações com Investidores • Prospecto Estratégico do Spin-off 2027
            </p>
          </div>
        </div>

        {/* Lado direito do topo: Ticker NASDAQ: FLEX com Preço em 48pt Bold e Variação Percentual em Cyan Neon */}
        <div className="flex flex-col md:items-end bg-[#0A0E17] p-3.5 sm:p-5 2xl:p-6 rounded-xl border border-[#1E293B] shadow-inner">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs 2xl:text-sm font-mono text-[#8A99AD] uppercase">
            <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse"></span>
            <strong className="text-white font-bold tracking-wider">NASDAQ: FLEX</strong>
            <span className="hidden xs:inline">• Cotação em Tempo Real</span>
          </div>
          
          <div className="flex items-baseline justify-between md:justify-end gap-3 mt-1">
            <span className="text-3xl sm:text-5xl lg:text-6xl 2xl:text-7xl font-black font-mono tracking-tight text-white">
              US$ 135,00
            </span>
            <div className="flex flex-col items-end">
              <span className="text-xs sm:text-base 2xl:text-lg font-bold font-mono text-[#00E5FF] flex items-center gap-0.5">
                <ArrowUpRight size={18} className="2xl:w-5 2xl:h-5" />
                +154,2%
              </span>
              <span className="text-[9px] sm:text-[10px] 2xl:text-xs font-mono text-[#8A99AD]">(12 Meses)</span>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2 text-[10px] sm:text-[11px] 2xl:text-xs font-mono text-[#8A99AD] flex-wrap">
            <span>Pico Máximo 52 Semanas: <strong className="text-[#00E5FF]">US$ 135,00</strong></span>
            <span>•</span>
            <span>Múltiplo P/E: <strong className="text-[#FFB300]">58,0x</strong></span>
          </div>
        </div>
      </div>

      {/* Centralized Main Title in Montserrat uppercase Bold */}
      <div className="mt-6 sm:mt-8 2xl:mt-10 text-center max-w-4xl 2xl:max-w-5xl mx-auto space-y-3 sm:space-y-4">
        <h1 className="text-xl sm:text-3xl lg:text-4xl 2xl:text-5xl font-extrabold uppercase tracking-tight text-white font-heading leading-tight">
          DISRUPÇÃO EM INFRAESTRUTURA DE IA E RESTRUTURAÇÃO CORPORATIVA (SPIN-OFF 2027)
        </h1>
        <p className="text-xs sm:text-base 2xl:text-lg text-[#8A99AD] leading-relaxed max-w-3xl 2xl:max-w-4xl mx-auto">
          Dossiê analítico auditado sobre a cisão da unidade <strong className="text-white">Cloud and Power Infrastructure (CPI)</strong>, o atingimento recorde de <strong className="text-[#00E5FF]">6,7% de margem operacional</strong> e o confronto de valuation entre a tese executiva e os princípios de Graham & Dodd.
        </p>

        {/* Dois Botões de Ação (CTAs) */}
        <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <button
            onClick={onOpenExport}
            className="w-full sm:w-auto px-5 sm:px-7 2xl:px-9 py-3 sm:py-3.5 2xl:py-4 rounded-lg 2xl:rounded-xl bg-[#00E5FF] hover:bg-[#00E5FF]/90 text-[#0A0E17] font-bold text-xs sm:text-sm 2xl:text-base uppercase tracking-wider font-heading flex items-center justify-center gap-2.5 transition-all transform hover:-translate-y-0.5 shadow-lg shadow-[#00E5FF]/20 cursor-pointer min-h-[44px] 2xl:min-h-[52px]"
          >
            <Download size={18} className="text-[#0A0E17] 2xl:w-5 2xl:h-5" />
            <span>Baixar Relatório do Spin-off (PDF)</span>
          </button>

          <button
            onClick={onOpenBalanceSheet}
            className="w-full sm:w-auto px-5 sm:px-7 2xl:px-9 py-3 sm:py-3.5 2xl:py-4 rounded-lg 2xl:rounded-xl bg-transparent hover:bg-[#111827] text-[#F4F6F8] hover:text-[#00E5FF] border border-[#1E293B] hover:border-[#00E5FF]/60 font-semibold text-xs sm:text-sm 2xl:text-base font-mono flex items-center justify-center gap-2.5 transition-all cursor-pointer min-h-[44px] 2xl:min-h-[52px]"
          >
            <FileSpreadsheet size={18} className="text-[#00E5FF] 2xl:w-5 2xl:h-5" />
            <span>Acessar Balanço FY2026</span>
          </button>
        </div>
      </div>
    </section>
  );
}
