import React, { useState } from 'react';
import { 
  X, 
  Download, 
  Copy, 
  Check, 
  FileText, 
  Printer, 
  FileSpreadsheet,
  FileCheck2,
  Cpu,
  Layers
} from 'lucide-react';
import { generateExportJSON, generateExportCSV, getExecutiveMarkdownReport } from '../../services/exportService';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ExportModal({ isOpen, onClose }: ExportModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyMarkdown = () => {
    const text = getExecutiveMarkdownReport();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 lg:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
      <div 
        className="bg-[#111827] border border-[#1E293B] rounded-xl sm:rounded-2xl w-full max-w-2xl 2xl:max-w-3xl max-h-[88vh] sm:max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-[#F4F6F8]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 border-b border-[#1E293B] flex items-center justify-between bg-[#0A0E17] gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 2xl:w-11 2xl:h-11 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] flex-shrink-0">
              <FileCheck2 size={18} className="2xl:w-5 2xl:h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base 2xl:text-lg font-bold uppercase tracking-wider text-white font-heading">
                Relatório Oficial do Spin-off (PDF & Dados)
              </h2>
              <p className="text-xs 2xl:text-sm text-[#8A99AD]">
                Prospecto executivo, balanço FY2026 e modelagem fundamentalista auditada
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[#8A99AD] hover:text-white hover:bg-[#1E293B] transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Fechar modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-4 sm:p-6 2xl:p-8 space-y-4 overflow-y-auto flex-1">
          <div className="p-3.5 bg-[#0A0E17] rounded-xl border border-[#00E5FF]/30 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse flex-shrink-0"></div>
            <p className="text-xs 2xl:text-sm text-[#8A99AD] font-mono">
              Arquivo formatado para apresentações institucionais, comitês de investimento e auditorias de valuation.
            </p>
          </div>

          {/* Export Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1">
            {/* 1. Imprimir / Salvar como PDF */}
            <div 
              onClick={handlePrintPDF}
              className="p-4 rounded-xl bg-[#0A0E17] border border-[#1E293B] hover:border-[#00E5FF]/60 transition-all cursor-pointer group flex flex-col justify-between space-y-3 shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-[#00E5FF]/10 text-[#00E5FF] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Printer size={20} />
                </div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30">
                  Pronto para Impressão
                </span>
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-white font-heading">Imprimir Dossiê Completo (PDF)</h3>
                <p className="text-[11px] sm:text-xs text-[#8A99AD] mt-1 leading-relaxed">
                  Gera versão em alta definição formatada para impressão direta ou exportação em PDF via navegador.
                </p>
              </div>
              <button className="w-full py-2 bg-[#111827] group-hover:bg-[#00E5FF] text-white group-hover:text-[#0A0E17] font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer min-h-[38px]">
                <Download size={14} />
                <span>Imprimir / Salvar PDF</span>
              </button>
            </div>

            {/* 2. Exportar Matriz em CSV */}
            <div 
              onClick={generateExportCSV}
              className="p-4 rounded-xl bg-[#0A0E17] border border-[#1E293B] hover:border-emerald-500/60 transition-all cursor-pointer group flex flex-col justify-between space-y-3 shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <FileSpreadsheet size={20} />
                </div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  Planilha Excel / CSV
                </span>
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-white font-heading">Exportar Matriz de Dados (CSV)</h3>
                <p className="text-[11px] sm:text-xs text-[#8A99AD] mt-1 leading-relaxed">
                  Baixe a tabela com as 11 métricas verificadas, referências cruzadas e dimensões financeiras.
                </p>
              </div>
              <button className="w-full py-2 bg-[#111827] group-hover:bg-emerald-500 text-white group-hover:text-[#0A0E17] font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer min-h-[38px]">
                <Download size={14} />
                <span>Baixar Arquivo CSV</span>
              </button>
            </div>

            {/* 3. Exportar Dataset JSON */}
            <div 
              onClick={generateExportJSON}
              className="p-4 rounded-xl bg-[#0A0E17] border border-[#1E293B] hover:border-blue-500/60 transition-all cursor-pointer group flex flex-col justify-between space-y-3 shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Layers size={20} />
                </div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30">
                  Estrutura JSON
                </span>
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-white font-heading">Exportar Dataset Bruto (JSON)</h3>
                <p className="text-[11px] sm:text-xs text-[#8A99AD] mt-1 leading-relaxed">
                  Exporta todas as séries temporais, estruturas societárias do spin-off e lista de 12 fontes auditadas.
                </p>
              </div>
              <button className="w-full py-2 bg-[#111827] group-hover:bg-blue-500 text-white group-hover:text-[#0A0E17] font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer min-h-[38px]">
                <Download size={14} />
                <span>Baixar Dados em JSON</span>
              </button>
            </div>

            {/* 4. Copiar Sumário Executivo */}
            <div 
              onClick={handleCopyMarkdown}
              className="p-4 rounded-xl bg-[#0A0E17] border border-[#1E293B] hover:border-[#FFB300]/60 transition-all cursor-pointer group flex flex-col justify-between space-y-3 shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-[#FFB300]/10 text-[#FFB300] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <FileText size={20} />
                </div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#FFB300]/10 text-[#FFB300] border-[#FFB300]/30">
                  {copied ? 'Copiado!' : 'Markdown'}
                </span>
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-white font-heading">Copiar Sumário Executivo</h3>
                <p className="text-[11px] sm:text-xs text-[#8A99AD] mt-1 leading-relaxed">
                  Copia para a área de transferência um resumo analítico pronto para inclusão em e-mails e relatórios.
                </p>
              </div>
              <button className="w-full py-2 bg-[#111827] group-hover:bg-[#FFB300] text-white group-hover:text-[#0A0E17] font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer min-h-[38px]">
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Sumário Copiado!' : 'Copiar Texto'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5 border-t border-[#1E293B] bg-[#0A0E17] flex items-center justify-between text-xs text-[#8A99AD]">
          <span>Flex Ltd. Relações com Investidores • SEC CIK: 0000866374</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#1E293B] hover:bg-[#2A374D] text-white font-medium transition-colors cursor-pointer min-h-[40px] flex items-center justify-center"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
