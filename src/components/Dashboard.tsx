import React, { useState } from 'react';
import { 
  TrendingUp, 
  ArrowUpRight, 
  Download, 
  FileSpreadsheet, 
  ShieldAlert, 
  BookOpen, 
  ExternalLink, 
  CheckCircle2, 
  AlertTriangle,
  Scale,
  Cpu,
  Layers,
  FileText,
  ChevronRight,
  Info,
  Lock,
  Building
} from 'lucide-react';
import { Navbar } from './Navbar';
import { KPIGrid } from './KPIGrid';
import { DataTableSection } from './DataTableSection';
import { FinancialCharts } from './FinancialCharts';
import { DualPerspective } from './DualPerspective';
import { SourcesModal } from './SourcesModal';
import { ExportModal } from './ExportModal';
import { BalanceSheetModal } from './BalanceSheetModal';
import { REFERENCES_DATA } from '../data/flexData';

export function Dashboard() {
  const [isSourcesOpen, setIsSourcesOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isBalanceSheetOpen, setIsBalanceSheetOpen] = useState(false);
  const [highlightSourceId, setHighlightSourceId] = useState<number | null>(null);

  const handleOpenSource = (sourceId: number) => {
    setHighlightSourceId(sourceId);
    setIsSourcesOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0E17] text-[#F4F6F8] flex flex-col selection:bg-[#00E5FF]/20 selection:text-[#00E5FF]">
      {/* Navigation Topbar */}
      <Navbar 
        onOpenSources={() => { setHighlightSourceId(null); setIsSourcesOpen(true); }}
        onOpenExport={() => setIsExportOpen(true)}
        onOpenBalanceSheet={() => setIsBalanceSheetOpen(true)}
      />

      <main className="flex-1 max-w-7xl 2xl:max-w-[1680px] 3xl:max-w-[2100px] w-full mx-auto px-3.5 sm:px-6 lg:px-8 2xl:px-12 py-5 sm:py-8 2xl:py-12 space-y-8 sm:space-y-12 2xl:space-y-16">
        
        {/* =========================================================================
            1. CABEÇALHO EXECUTIVO (TOPO DA PÁGINA - HERO SECTION)
           ========================================================================= */}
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
                {/* 48pt Bold Impact Font for Stock Price */}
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
              {/* Botão primário preenchido em Cyan Neon com texto em preto */}
              <button
                onClick={() => setIsExportOpen(true)}
                className="w-full sm:w-auto px-5 sm:px-7 2xl:px-9 py-3 sm:py-3.5 2xl:py-4 rounded-lg 2xl:rounded-xl bg-[#00E5FF] hover:bg-[#00E5FF]/90 text-[#0A0E17] font-bold text-xs sm:text-sm 2xl:text-base uppercase tracking-wider font-heading flex items-center justify-center gap-2.5 transition-all transform hover:-translate-y-0.5 shadow-lg shadow-[#00E5FF]/20 cursor-pointer min-h-[44px] 2xl:min-h-[52px]"
              >
                <Download size={18} className="text-[#0A0E17] 2xl:w-5 2xl:h-5" />
                <span>Baixar Relatório do Spin-off (PDF)</span>
              </button>

              {/* Botão secundário em contorno simples (outline) */}
              <button
                onClick={() => setIsBalanceSheetOpen(true)}
                className="w-full sm:w-auto px-5 sm:px-7 2xl:px-9 py-3 sm:py-3.5 2xl:py-4 rounded-lg 2xl:rounded-xl bg-transparent hover:bg-[#111827] text-[#F4F6F8] hover:text-[#00E5FF] border border-[#1E293B] hover:border-[#00E5FF]/60 font-semibold text-xs sm:text-sm 2xl:text-base font-mono flex items-center justify-center gap-2.5 transition-all cursor-pointer min-h-[44px] 2xl:min-h-[52px]"
              >
                <FileSpreadsheet size={18} className="text-[#00E5FF] 2xl:w-5 2xl:h-5" />
                <span>Acessar Balanço FY2026</span>
              </button>
            </div>
          </div>
        </section>


        {/* =========================================================================
            2. PAINEL DE MÉTRICAS E TABELA DE COLETA DE DADOS (SEÇÃO CENTRAL - SUPERIOR)
           ========================================================================= */}
        <section id="metrics-and-table-section" className="space-y-6 sm:space-y-8 2xl:space-y-10">
          {/* Grade de 4 Cartões Numéricos (KPI Grid) */}
          <KPIGrid onSelectSource={handleOpenSource} />

          {/* Tabela de Coleta e Verificação de Dados */}
          <DataTableSection onSelectSource={handleOpenSource} />
        </section>


        {/* =========================================================================
            3. MÓDULO VISUAL DE GRÁFICOS (SEÇÃO CENTRAL - INTERMEDIÁRIA)
           ========================================================================= */}
        <section id="charts-module-section">
          <FinancialCharts onSelectSource={handleOpenSource} />
        </section>


        {/* =========================================================================
            4. BLOCO DE ANÁLISE ESTRATÉGICA E DEBATE DE PERSONAS (SEÇÃO CENTRAL - INFERIOR)
           ========================================================================= */}
        <section id="strategic-debate-section">
          <DualPerspective onSelectSource={handleOpenSource} />
        </section>


        {/* =========================================================================
            5. CONCLUSÃO E RODAPÉ INSTITUCIONAL (BASE DA PÁGINA)
           ========================================================================= */}
        <section id="conclusion-and-footer-section" className="space-y-6 sm:space-y-8 2xl:space-y-10">
          {/* Bloco Final de Largura Total (Full Width) para o Resumo do Diagnóstico */}
          <div className="bg-[#111827] border border-[#1E293B] rounded-2xl p-5 sm:p-8 lg:p-10 2xl:p-12 shadow-2xl relative overflow-hidden">
            {/* Top Badge */}
            <div className="flex items-center justify-center gap-2 mb-3 sm:mb-4">
              <span className="text-[10px] sm:text-[11px] 2xl:text-xs font-mono uppercase px-3 py-1 rounded-full bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30 font-bold tracking-widest text-center">
                Síntese do Diagnóstico Estratégico (2026–2031)
              </span>
            </div>

            {/* Centralized Diagnostic Title */}
            <h2 className="text-lg sm:text-2xl lg:text-3xl 2xl:text-4xl font-black uppercase text-center text-white font-heading max-w-3xl 2xl:max-w-4xl mx-auto">
              Veredito de Valuation & Perspectiva Fundamentalista
            </h2>

            {/* As 3 Conclusões Finais */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 2xl:gap-8 mt-6 sm:mt-8">
              {/* Conclusão 1: Ausência de Caráter Defensivo na Alta */}
              <div className="p-4 sm:p-5 2xl:p-7 rounded-xl bg-[#0A0E17] border border-[#1E293B] flex flex-col justify-between group hover:border-[#00E5FF]/40 transition-colors">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-6 h-6 2xl:w-7 2xl:h-7 rounded-full bg-[#00E5FF]/20 text-[#00E5FF] font-mono font-bold text-xs 2xl:text-sm flex items-center justify-center border border-[#00E5FF]/40 flex-shrink-0">
                      1
                    </span>
                    <h3 className="text-xs sm:text-sm 2xl:text-base font-bold uppercase text-white font-heading">
                      Ausência de Caráter Defensivo na Alta
                    </h3>
                  </div>
                  <p className="text-xs 2xl:text-sm text-[#8A99AD] leading-relaxed">
                    O salto vertical para US$ 135,00 não refletiu um fluxo de capital defensivo ou fuga para ativos seguros. O rali resultou da reprecificação acelerada das expectativas em torno da divisão de energia e do anúncio do spin-off da <strong className="text-white">CPI</strong>, combinados à alavancagem operacional histórica do Q4 FY2026.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#1E293B] text-[10px] 2xl:text-xs font-mono text-[#00E5FF]">
                  Múltiplos esticados (P/E de 12,5x para 58,0x)
                </div>
              </div>

              {/* Conclusão 2: Margem de Segurança Reduzida */}
              <div className="p-4 sm:p-5 2xl:p-7 rounded-xl bg-[#0A0E17] border border-[#1E293B] flex flex-col justify-between group hover:border-[#FFB300]/40 transition-colors">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-6 h-6 2xl:w-7 2xl:h-7 rounded-full bg-[#FFB300]/20 text-[#FFB300] font-mono font-bold text-xs 2xl:text-sm flex items-center justify-center border border-[#FFB300]/40 flex-shrink-0">
                      2
                    </span>
                    <h3 className="text-xs sm:text-sm 2xl:text-base font-bold uppercase text-white font-heading">
                      Margem de Segurança Reduzida
                    </h3>
                  </div>
                  <p className="text-xs 2xl:text-sm text-[#8A99AD] leading-relaxed">
                    Sob a ótica clássica de Graham & Dodd, a ação eliminou sua margem de segurança no patamar de US$ 132–135. A margem líquida estrutural de <strong className="text-white">~3,2% a 3,4%</strong> e o CapEx massivo projetado de <strong className="text-white">US$ 1,5B</strong> em FY2027 deixam a empresa vulnerável caso haja qualquer atraso nas entregas dos hiperescaladores.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#1E293B] text-[10px] 2xl:text-xs font-mono text-[#FFB300]">
                  Sensibilidade elevada a correções de curto prazo
                </div>
              </div>

              {/* Conclusão 3: Cenário para 5 Anos (2031) */}
              <div className="p-4 sm:p-5 2xl:p-7 rounded-xl bg-[#0A0E17] border border-[#1E293B] flex flex-col justify-between group hover:border-[#00E5FF]/40 transition-colors">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-6 h-6 2xl:w-7 2xl:h-7 rounded-full bg-[#00E5FF]/20 text-[#00E5FF] font-mono font-bold text-xs 2xl:text-sm flex items-center justify-center border border-[#00E5FF]/40 flex-shrink-0">
                      3
                    </span>
                    <h3 className="text-xs sm:text-sm 2xl:text-base font-bold uppercase text-white font-heading">
                      Cenário para 5 Anos (2031)
                    </h3>
                  </div>
                  <p className="text-xs 2xl:text-sm text-[#8A99AD] leading-relaxed">
                    A longo prazo, a separação criará duas entidades sólidas: a <strong className="text-[#00E5FF]">SpinCo</strong> como líder global em refrigeração JetCool e montagem de supercomputadores IA, e a <strong className="text-white">RemainCo</strong> gerando caixa estável. A assimetria favorável para novas entradas ressurgirá após a digestão de múltiplos do ciclo de 2027/28.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#1E293B] text-[10px] 2xl:text-xs font-mono text-[#00E5FF]">
                  Geração consolidada de valor pós-maturação
                </div>
              </div>
            </div>
          </div>


          {/* Rodapé Institucional com Disclaimers, Links SEC e 12 Referências Auditadas */}
          <footer className="pt-6 sm:pt-8 pb-10 sm:pb-12 border-t border-[#1E293B] space-y-6 sm:space-y-8">
            
            {/* Direct SEC Filings Links Row */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 2xl:p-5 rounded-xl bg-[#111827] border border-[#1E293B]">
              <div className="flex items-center gap-3">
                <Building size={20} className="text-[#00E5FF] 2xl:w-6 2xl:h-6 flex-shrink-0" />
                <div>
                  <h4 className="text-xs 2xl:text-sm font-bold uppercase text-white font-heading">
                    Documentos Regulatórios Arquivados na SEC
                  </h4>
                  <p className="text-[10px] sm:text-[11px] 2xl:text-xs text-[#8A99AD]">
                    Acesse as declarações oficiais de registro e demonstrações auditadas da Flex Ltd.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto">
                <button
                  onClick={() => setIsBalanceSheetOpen(true)}
                  className="flex-1 sm:flex-none px-3 py-2 2xl:px-4 2xl:py-2.5 rounded-lg bg-[#0A0E17] hover:bg-[#1E293B] text-xs 2xl:text-sm font-mono text-[#00E5FF] border border-[#1E293B] flex items-center justify-center gap-1.5 transition-colors cursor-pointer min-h-[40px] 2xl:min-h-[44px]"
                >
                  <FileText size={13} className="2xl:w-4 2xl:h-4" />
                  <span>SEC Form 10-K (FY26)</span>
                </button>
                <button
                  onClick={() => handleOpenSource(10)}
                  className="flex-1 sm:flex-none px-3 py-2 2xl:px-4 2xl:py-2.5 rounded-lg bg-[#0A0E17] hover:bg-[#1E293B] text-xs 2xl:text-sm font-mono text-[#F4F6F8] hover:text-[#00E5FF] border border-[#1E293B] flex items-center justify-center gap-1.5 transition-colors cursor-pointer min-h-[40px] 2xl:min-h-[44px]"
                >
                  <FileText size={13} className="2xl:w-4 2xl:h-4" />
                  <span>Form 8-K (Spin-off CPI)</span>
                </button>
                <button
                  onClick={() => handleOpenSource(11)}
                  className="flex-1 sm:flex-none px-3 py-2 2xl:px-4 2xl:py-2.5 rounded-lg bg-[#0A0E17] hover:bg-[#1E293B] text-xs 2xl:text-sm font-mono text-[#F4F6F8] hover:text-[#00E5FF] border border-[#1E293B] flex items-center justify-center gap-1.5 transition-colors cursor-pointer min-h-[40px] 2xl:min-h-[44px]"
                >
                  <FileText size={13} className="2xl:w-4 2xl:h-4" />
                  <span>Form 10-12B (Registration)</span>
                </button>
              </div>
            </div>

            {/* Full List of 12 Numbered References formatted in 10pt Cool Gray */}
            <div className="space-y-3">
              <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-1">
                <h4 className="text-xs 2xl:text-sm font-bold uppercase tracking-wider text-[#F4F6F8] font-heading flex items-center gap-2">
                  <BookOpen size={14} className="text-[#00E5FF] 2xl:w-4 2xl:h-4" />
                  Fontes e Referências Auditadas [1] a [12]
                </h4>
                <span className="text-[10px] 2xl:text-xs font-mono text-[#8A99AD]">
                  Norma Técnica de Citação e Conciliação
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 3xl:grid-cols-6 gap-2.5 sm:gap-3 2xl:gap-4">
                {REFERENCES_DATA.map((ref) => (
                  <div
                    key={ref.id}
                    onClick={() => handleOpenSource(ref.id)}
                    className="p-2.5 2xl:p-3.5 rounded-lg bg-[#111827]/60 border border-[#1E293B] hover:border-[#00E5FF]/40 transition-colors cursor-pointer group flex items-start gap-2.5"
                  >
                    <span className="text-[10px] 2xl:text-xs font-mono font-bold text-[#00E5FF] bg-[#0A0E17] px-1.5 py-0.5 rounded border border-[#1E293B] flex-shrink-0">
                      [{ref.id}]
                    </span>
                    <div className="overflow-hidden min-w-0">
                      <div className="text-[11px] 2xl:text-xs font-semibold text-[#F4F6F8] group-hover:text-[#00E5FF] transition-colors truncate">
                        {ref.title}
                      </div>
                      <div className="text-[10px] 2xl:text-[11px] text-[#8A99AD] font-mono truncate">
                        {ref.sourceName} • {ref.date}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mandatory Disclaimers / Safe Harbor / Forward-Looking Statements */}
            <div className="p-4 2xl:p-6 rounded-xl bg-[#0A0E17] border border-[#1E293B] text-[10px] 2xl:text-xs text-[#8A99AD] leading-relaxed space-y-2 font-mono">
              <div className="flex items-center gap-1.5 text-white font-bold uppercase font-heading text-[11px] 2xl:text-xs">
                <ShieldAlert size={14} className="text-[#FFB300] 2xl:w-4 2xl:h-4" />
                <span>Avisos Legais Obrigatórios de IPO / Spin-off (Safe Harbor & Disclaimers)</span>
              </div>
              <p>
                <strong>Declarações sobre o Futuro (Forward-Looking Statements):</strong> Este documento contém declarações prospectivas nos termos da Seção 27A do Securities Act de 1933 e da Seção 21E do Securities Exchange Act de 1934. Declarações sobre o spin-off da unidade CPI, datas estimadas para o Q1 2027, metas de receita, margem operacional ajustada, investimentos em CapEx e contratos com parceiros industriais e hiperescaladores envolvem riscos materiais e incertezas que podem fazer com que os resultados reais divirjam substancialmente das expectativas apresentadas.
              </p>
              <p>
                <strong>Isenção de Recomendação de Investimento:</strong> O material aqui disponibilizado tem finalidade estritamente informativa e analítica. Não constitui oferta de venda nem solicitação de oferta de compra de títulos mobiliários em qualquer jurisdição. Investimentos em ações e ativos de tecnologia envolvem risco de perda de capital. Consulte os relatórios oficiais arquivados pela Flex Ltd. na U.S. Securities and Exchange Commission (SEC) antes de tomar qualquer decisão financeira.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between text-[#8A99AD] border-t border-[#1E293B]/60 gap-1 text-center sm:text-left">
                <span>© 2026–2027 Flex Ltd. Todos os direitos reservados.</span>
                <span>NASDAQ: FLEX • CUSIP: Y2573F 102 • Sede Corporativa: Austin, TX</span>
              </div>
            </div>

          </footer>

        </section>

      </main>

      {/* Interactive Modals */}
      <SourcesModal 
        isOpen={isSourcesOpen} 
        onClose={() => setIsSourcesOpen(false)} 
        highlightSourceId={highlightSourceId} 
      />

      <ExportModal 
        isOpen={isExportOpen} 
        onClose={() => setIsExportOpen(false)} 
      />

      <BalanceSheetModal 
        isOpen={isBalanceSheetOpen} 
        onClose={() => setIsBalanceSheetOpen(false)} 
      />
    </div>
  );
}
