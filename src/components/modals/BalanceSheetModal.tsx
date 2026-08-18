import React, { useState } from 'react';
import { 
  X, 
  FileSpreadsheet, 
  DollarSign, 
  CheckCircle2, 
  ExternalLink, 
  Download, 
  ShieldCheck,
  TrendingUp,
  Scale
} from 'lucide-react';
import { BALANCE_SHEET_FY2026 } from '../../data/balanceSheet';

interface BalanceSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BalanceSheetModal({ isOpen, onClose }: BalanceSheetModalProps) {
  const [activeSubTab, setActiveSubTab] = useState<'income' | 'balance' | 'ratios'>('income');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 lg:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
      <div 
        className="bg-[#111827] border border-[#1E293B] rounded-xl sm:rounded-2xl w-full max-w-4xl 2xl:max-w-5xl max-h-[88vh] sm:max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-[#F4F6F8]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 2xl:p-6 border-b border-[#1E293B] bg-[#0A0E17] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 2xl:w-12 2xl:h-12 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] flex-shrink-0">
              <FileSpreadsheet size={20} className="2xl:w-6 2xl:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] 2xl:text-xs font-mono uppercase px-2 py-0.5 rounded bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/30 font-semibold">
                  SEC Form 10-K Auditado
                </span>
                <span className="text-xs 2xl:text-sm font-mono text-[#8A99AD]">NASDAQ: FLEX</span>
              </div>
              <h2 className="text-sm sm:text-base 2xl:text-lg font-bold uppercase tracking-wider text-[#F4F6F8] font-heading mt-0.5">
                Demonstrações Financeiras Consolidadas FY2026
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 sm:p-2.5 rounded-lg text-[#8A99AD] hover:text-white hover:bg-[#1E293B] transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Fechar modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="px-4 sm:px-5 py-2.5 bg-[#0D1321] border-b border-[#1E293B] flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-1">
            <button
              onClick={() => setActiveSubTab('income')}
              className={`px-3 sm:px-3.5 py-1.5 2xl:py-2 text-xs 2xl:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[36px] ${
                activeSubTab === 'income'
                  ? 'bg-[#00E5FF] text-[#0A0E17] font-bold shadow-xs'
                  : 'text-[#8A99AD] hover:text-white hover:bg-[#1E293B]'
              }`}
            >
              Demonstração do Resultado (DRE)
            </button>
            <button
              onClick={() => setActiveSubTab('balance')}
              className={`px-3 sm:px-3.5 py-1.5 2xl:py-2 text-xs 2xl:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[36px] ${
                activeSubTab === 'balance'
                  ? 'bg-[#00E5FF] text-[#0A0E17] font-bold shadow-xs'
                  : 'text-[#8A99AD] hover:text-white hover:bg-[#1E293B]'
              }`}
            >
              Balanço Patrimonial
            </button>
            <button
              onClick={() => setActiveSubTab('ratios')}
              className={`px-3 sm:px-3.5 py-1.5 2xl:py-2 text-xs 2xl:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[36px] ${
                activeSubTab === 'ratios'
                  ? 'bg-[#00E5FF] text-[#0A0E17] font-bold shadow-xs'
                  : 'text-[#8A99AD] hover:text-white hover:bg-[#1E293B]'
              }`}
            >
              Indicadores de Solvência
            </button>
          </div>

          <div className="text-[11px] 2xl:text-xs font-mono text-[#8A99AD] hidden xs:block">
            Valores em Milhões de USD ($M)
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-5 2xl:p-6 overflow-y-auto space-y-4 flex-1">
          {activeSubTab === 'income' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs 2xl:text-sm text-[#8A99AD] pb-1 border-b border-[#1E293B] font-mono uppercase">
                <span>Rubrica Financeira</span>
                <span>Valor Consolidado</span>
              </div>
              <div className="divide-y divide-[#1E293B]/60 font-mono text-xs 2xl:text-sm">
                {BALANCE_SHEET_FY2026.incomeStatement.map((row, idx) => (
                  <div key={idx} className="py-2.5 sm:py-3 flex items-center justify-between gap-3 hover:bg-[#1E293B]/20 px-2 rounded">
                    <div>
                      <span className={`font-semibold ${row.item.includes('Lucro') ? 'text-[#00E5FF]' : row.item.includes('Receita') ? 'text-white font-bold' : 'text-[#F4F6F8]'}`}>
                        {row.item}
                      </span>
                      <p className="text-[11px] 2xl:text-xs text-[#8A99AD] font-sans mt-0.5">{row.note}</p>
                    </div>
                    <span className={`font-bold text-xs sm:text-sm 2xl:text-base flex-shrink-0 ${row.value.includes('(') ? 'text-[#FFB300]' : 'text-[#00E5FF]'}`}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSubTab === 'balance' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs 2xl:text-sm text-[#8A99AD] pb-1 border-b border-[#1E293B] font-mono uppercase">
                <span>Conta Contábil</span>
                <span>Saldo Auditado</span>
              </div>
              <div className="divide-y divide-[#1E293B]/60 font-mono text-xs 2xl:text-sm">
                {BALANCE_SHEET_FY2026.balanceSheet.map((row, idx) => (
                  <div key={idx} className="py-2.5 sm:py-3 flex items-center justify-between gap-3 hover:bg-[#1E293B]/20 px-2 rounded">
                    <div className="flex flex-col xs:flex-row xs:items-center gap-1 xs:gap-2">
                      <span className={`font-semibold ${row.item.includes('Total') ? 'text-white font-bold' : 'text-[#F4F6F8]'}`}>
                        {row.item}
                      </span>
                      <span className="text-[10px] 2xl:text-xs font-sans px-1.5 py-0.5 rounded bg-[#1E293B] text-[#8A99AD] w-max">
                        {row.category}
                      </span>
                    </div>
                    <span className="font-bold text-xs sm:text-sm 2xl:text-base text-[#00E5FF] flex-shrink-0">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSubTab === 'ratios' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {BALANCE_SHEET_FY2026.keyRatios.map((ratio, idx) => (
                <div key={idx} className="p-4 2xl:p-5 rounded-xl bg-[#0A0E17] border border-[#1E293B] flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs 2xl:text-sm">
                    <span className="text-[#8A99AD] font-medium">{ratio.name}</span>
                    <span className={`text-[10px] 2xl:text-xs font-mono px-2 py-0.5 rounded border ${
                      ratio.status === 'Alerta CapEx' 
                        ? 'bg-[#FFB300]/10 text-[#FFB300] border-[#FFB300]/30' 
                        : 'bg-[#00E5FF]/10 text-[#00E5FF] border-[#00E5FF]/30'
                    }`}>
                      {ratio.status}
                    </span>
                  </div>
                  <div className="text-xl sm:text-2xl 2xl:text-3xl font-black font-mono text-white mt-2">
                    {ratio.value}
                  </div>
                  <div className="text-[11px] 2xl:text-xs font-mono text-[#8A99AD] mt-1 pt-2 border-t border-[#1E293B]/60">
                    Parâmetro de Mercado: {ratio.standard}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-[#1E293B] bg-[#0A0E17] flex flex-col sm:flex-row items-center justify-between text-xs 2xl:text-sm text-[#8A99AD] gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-emerald-400" />
            <span>Auditado e Arquivado na SEC (Form 10-K FY2026)</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 rounded-lg bg-[#1E293B] hover:bg-[#2A374D] text-white text-xs 2xl:text-sm font-semibold transition-colors cursor-pointer min-h-[40px] flex items-center justify-center"
            >
              Fechar Demonstrações
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
