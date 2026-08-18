import React from 'react';
import { 
  Building, 
  FileText, 
  BookOpen, 
  ShieldAlert 
} from 'lucide-react';
import { REFERENCES_DATA } from '../../data/references';

interface InstitutionalFooterProps {
  onOpenBalanceSheet: () => void;
  onOpenSource: (sourceId: number) => void;
}

export function InstitutionalFooter({ onOpenBalanceSheet, onOpenSource }: InstitutionalFooterProps) {
  return (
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
            onClick={onOpenBalanceSheet}
            className="flex-1 sm:flex-none px-3 py-2 2xl:px-4 2xl:py-2.5 rounded-lg bg-[#0A0E17] hover:bg-[#1E293B] text-xs 2xl:text-sm font-mono text-[#00E5FF] border border-[#1E293B] flex items-center justify-center gap-1.5 transition-colors cursor-pointer min-h-[40px] 2xl:min-h-[44px]"
          >
            <FileText size={13} className="2xl:w-4 2xl:h-4" />
            <span>SEC Form 10-K (FY26)</span>
          </button>
          <button
            onClick={() => onOpenSource(10)}
            className="flex-1 sm:flex-none px-3 py-2 2xl:px-4 2xl:py-2.5 rounded-lg bg-[#0A0E17] hover:bg-[#1E293B] text-xs 2xl:text-sm font-mono text-[#F4F6F8] hover:text-[#00E5FF] border border-[#1E293B] flex items-center justify-center gap-1.5 transition-colors cursor-pointer min-h-[40px] 2xl:min-h-[44px]"
          >
            <FileText size={13} className="2xl:w-4 2xl:h-4" />
            <span>Form 8-K (Spin-off CPI)</span>
          </button>
          <button
            onClick={() => onOpenSource(11)}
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
              onClick={() => onOpenSource(ref.id)}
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
  );
}
