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
import { BALANCE_SHEET_FY2026 } from '../data/flexData';

interface BalanceSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BalanceSheetModal({ isOpen, onClose }: BalanceSheetModalProps) {
  const [activeSubTab, setActiveSubTab] = useState<'income' | 'balance' | 'ratios'>('income');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        className="bg-[#111827] border border-[#1E293B] rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-[#F4F6F8]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-[#1E293B] bg-[#0A0E17] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF]">
              <FileSpreadsheet size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/30 font-semibold">
                  SEC Form 10-K Auditado
                </span>
                <span className="text-xs font-mono text-[#8A99AD]">NASDAQ: FLEX</span>
              </div>
              <h2 className="text-base font-bold uppercase tracking-wider text-[#F4F6F8] font-heading mt-0.5">
                Demonstrações Financeiras Consolidadas FY2026
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[#8A99AD] hover:text-white hover:bg-[#1E293B] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="px-5 py-2.5 bg-[#0D1321] border-b border-[#1E293B] flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveSubTab('income')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                activeSubTab === 'income'
                  ? 'bg-[#00E5FF] text-[#0A0E17] font-bold shadow-xs'
                  : 'text-[#8A99AD] hover:text-white hover:bg-[#1E293B]'
              }`}
            >
              Demonstração do Resultado (DRE)
            </button>
            <button
              onClick={() => setActiveSubTab('balance')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                activeSubTab === 'balance'
                  ? 'bg-[#00E5FF] text-[#0A0E17] font-bold shadow-xs'
                  : 'text-[#8A99AD] hover:text-white hover:bg-[#1E293B]'
              }`}
            >
              Balanço Patrimonial
            </button>
            <button
              onClick={() => setActiveSubTab('ratios')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                activeSubTab === 'ratios'
                  ? 'bg-[#00E5FF] text-[#0A0E17] font-bold shadow-xs'
                  : 'text-[#8A99AD] hover:text-white hover:bg-[#1E293B]'
              }`}
            >
              Indicadores de Solvência
            </button>
          </div>

          <div className="text-[11px] font-mono text-[#8A99AD]">
            Valores em Milhões de USD ($M)
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {activeSubTab === 'income' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#8A99AD] pb-1 border-b border-[#1E293B] font-mono uppercase">
                <span>Rubrica Financeira</span>
                <span>Valor Consolidado</span>
              </div>
              <div className="divide-y divide-[#1E293B]/60 font-mono text-xs">
                {BALANCE_SHEET_FY2026.incomeStatement.map((row, idx) => (
                  <div key={idx} className="py-2.5 flex items-center justify-between gap-3 hover:bg-[#1E293B]/20 px-2 rounded">
                    <div>
                      <span className={`font-semibold ${row.item.includes('Lucro') ? 'text-[#00E5FF]' : row.item.includes('Receita') ? 'text-white font-bold' : 'text-[#F4F6F8]'}`}>
                        {row.item}
                      </span>
                      <p className="text-[11px] text-[#8A99AD] font-sans mt-0.5">{row.note}</p>
                    </div>
                    <span className={`font-bold text-sm ${row.value.includes('(') ? 'text-[#FFB300]' : 'text-[#00E5FF]'}`}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSubTab === 'balance' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#8A99AD] pb-1 border-b border-[#1E293B] font-mono uppercase">
                <span>Conta Contábil</span>
                <span>Saldo Auditado</span>
              </div>
              <div className="divide-y divide-[#1E293B]/60 font-mono text-xs">
                {BALANCE_SHEET_FY2026.balanceSheet.map((row, idx) => (
                  <div key={idx} className="py-2.5 flex items-center justify-between gap-3 hover:bg-[#1E293B]/20 px-2 rounded">
                    <div>
                      <span className={`font-semibold ${row.item.includes('Total') ? 'text-white font-bold' : 'text-[#F4F6F8]'}`}>
                        {row.item}
                      </span>
                      <span className="text-[10px] font-sans px-1.5 py-0.2 rounded bg-[#1E293B] text-[#8A99AD] ml-2">
                        {row.category}
                      </span>
                    </div>
                    <span className="font-bold text-sm text-[#00E5FF]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSubTab === 'ratios' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BALANCE_SHEET_FY2026.keyRatios.map((ratio, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-[#0A0E17] border border-[#1E293B] flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#8A99AD] font-medium">{ratio.name}</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                      ratio.status === 'Alerta CapEx' 
                        ? 'bg-[#FFB300]/10 text-[#FFB300] border-[#FFB300]/30' 
                        : 'bg-[#00E5FF]/10 text-[#00E5FF] border-[#00E5FF]/30'
                    }`}>
                      {ratio.status}
                    </span>
                  </div>
                  <div className="text-2xl font-bold font-mono text-white mt-2">
                    {ratio.value}
                  </div>
                  <div className="mt-2 pt-2 border-t border-[#1E293B] text-[11px] text-[#8A99AD] font-mono">
                    Parâmetro de referência: {ratio.standard}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#0A0E17] border-t border-[#1E293B] flex items-center justify-between text-xs text-[#8A99AD] font-mono">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={14} className="text-[#00E5FF]" />
            <span>Auditado por Deloitte & Touche LLP • Arquivo SEC Oficial</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#1E293B] hover:bg-[#2A374D] text-[#F4F6F8] rounded transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
