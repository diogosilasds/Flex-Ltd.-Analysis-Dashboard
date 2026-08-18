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
import { VERIFIED_DATA, REFERENCES_DATA, DUAL_PERSPECTIVE_DATA, SPINOFF_STRUCTURE } from '../data/flexData';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ExportModal({ isOpen, onClose }: ExportModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const exportJSON = () => {
    const dataToExport = {
      ticker: "NASDAQ: FLEX",
      report_title: "Disrupção em Infraestrutura de IA e Reestruturação Corporativa (Spin-off 2027)",
      date: "Ano Fiscal 2026 / Spin-off Q1 2027",
      verified_table: VERIFIED_DATA,
      dual_perspective: DUAL_PERSPECTIVE_DATA,
      spinoff_architecture: SPINOFF_STRUCTURE,
      references: REFERENCES_DATA
    };

    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FLEX_LTD_Relatorio_Spinoff_2027_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportCSV = () => {
    const headers = ["ID", "Categoria", "Dado / Informacao", "Destaque", "Explicacao", "Fontes", "Dimensao"];
    const rows = VERIFIED_DATA.map(d => [
      `"${d.id}"`,
      `"${d.category}"`,
      `"${d.dataPoint.replace(/"/g, '""')}"`,
      `"${d.highlightValue}"`,
      `"${d.explanation.replace(/"/g, '""')}"`,
      `"[${d.sources.join(', ')}]"`,
      `"${d.financialDimension}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FLEX_LTD_Matriz_Dados_Auditados_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyMarkdown = () => {
    const text = `
# RELATÓRIO DO SPIN-OFF & IPO 2027 - FLEX LTD. (NASDAQ: FLEX)
## DISRUPÇÃO EM INFRAESTRUTURA DE IA E RESTRUTURAÇÃO CORPORATIVA

### 1. Métricas Financeiras Consolidadas (FY2026)
- Preço da Ação: US$ 132,24 a US$ 135,00 (+154% em 12 meses)
- Múltiplo P/E: 30x a 58x (Média histórica EMS: 12x–14x)
- Receita Líquida Anual: US$ 27,9 Bilhões
- Margem Operacional Ajustada: 6,7% (Meta batida 1 ano antes)
- Margem Líquida Consolidada: ~3,2% a 3,4%
- Recompra de Ações (FY26): US$ 944 Milhões

### 2. Separação Corporativa Estrutural (Q1 2027)
- **SpinCo: Cloud and Power Infrastructure (CPI)**
  - CEO: Revathi Advaithi
  - Foco: Data centers, refrigeração líquida JetCool, módulos de potência, supercomputadores Cerebras CS-3 em Milpitas/CA.
  - Projeção de Crescimento: +65% a 75% (FY27) e >80% (FY28).
  - CapEx FY2027: US$ 1,4B a US$ 1,6B.
- **RemainCo: Flex Tradicional (Saúde, Automotivo, Industrial)**
  - CEO: Michael Hartung
  - Crescimento estável: 4% a 7% a.a. | Gerador previsível de fluxo de caixa livre.

### 3. Debate Executivo vs. Investidor de Valor
- **Revathi Advaithi (Visão Operacional):** Execução histórica, demanda secular por infraestrutura física de IA, contratos com Google e Cerebras.
- **Mellody Hobson (Lente de Valor - Graham & Dodd):** Ausência de Margem de Segurança a 58x P/E, desmistificação da alta defensiva, risco de sobrecapacidade em 2027–2029.

### 4. Conclusões Finais do Diagnóstico
1. Ausência de caráter defensivo na alta de 2026.
2. Margem de segurança reduzida para compras no patamar de US$ 135,00.
3. Cenário para 2031 com assimetria favorável apenas pós-digerimento de capacidade e maturação da SpinCo.
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        className="bg-[#111827] border border-[#1E293B] rounded-xl w-full max-w-2xl flex flex-col shadow-2xl overflow-hidden text-[#F4F6F8]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-[#1E293B] flex items-center justify-between bg-[#0A0E17]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF]">
              <FileCheck2 size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-white font-heading">
                Relatório Oficial do Spin-off (PDF & Dados)
              </h2>
              <p className="text-xs text-[#8A99AD]">
                Prospecto executivo, balanço FY2026 e modelagem fundamentalista auditada
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#8A99AD] hover:text-white hover:bg-[#1E293B] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="p-3 bg-[#0A0E17] rounded-lg border border-[#00E5FF]/30 flex items-center gap-3">
            <Cpu size={22} className="text-[#00E5FF] flex-shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-white uppercase font-heading">Prospecto do Spin-off Q1 2027 Pronto</span>
              <p className="text-[#8A99AD] mt-0.5">
                Contém síntese dos acordos industriais em Milpitas/CA, parcerias com Cerebras e Google, e análise de risco Graham & Dodd.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={handlePrintPDF}
              className="p-4 rounded-lg bg-[#0A0E17] border border-[#1E293B] hover:border-[#00E5FF] hover:bg-[#1E293B]/40 transition-all text-left group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <Printer size={20} className="text-[#00E5FF] group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#111827] text-[#00E5FF] border border-[#00E5FF]/30 font-bold">
                  PDF / Print
                </span>
              </div>
              <h3 className="text-xs font-bold text-white font-heading">Baixar / Imprimir Relatório PDF</h3>
              <p className="text-[11px] text-[#8A99AD] mt-1">Gera versão formatada e diagramada para impressão ou download em PDF.</p>
            </button>

            <button
              onClick={exportCSV}
              className="p-4 rounded-lg bg-[#0A0E17] border border-[#1E293B] hover:border-[#00E5FF] hover:bg-[#1E293B]/40 transition-all text-left group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <FileSpreadsheet size={20} className="text-[#00E5FF] group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#111827] text-[#8A99AD] border border-[#1E293B]">
                  .CSV
                </span>
              </div>
              <h3 className="text-xs font-bold text-white font-heading">Matriz de Dados (Planilha)</h3>
              <p className="text-[11px] text-[#8A99AD] mt-1">Exporta a tabela com os 11 pontos verificados e fontes oficiais.</p>
            </button>

            <button
              onClick={handleCopyMarkdown}
              className="p-4 rounded-lg bg-[#0A0E17] border border-[#1E293B] hover:border-[#00E5FF] hover:bg-[#1E293B]/40 transition-all text-left group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                {copied ? <Check size={20} className="text-[#00E5FF]" /> : <Copy size={20} className="text-[#8A99AD] group-hover:text-[#00E5FF] group-hover:scale-110 transition-transform" />}
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#111827] text-[#8A99AD] border border-[#1E293B]">
                  Markdown
                </span>
              </div>
              <h3 className="text-xs font-bold text-white font-heading">Copiar Síntese Executiva</h3>
              <p className="text-[11px] text-[#8A99AD] mt-1">{copied ? 'Copiado para a área de transferência!' : 'Copia o dossiê executivo completo para colar em notas ou e-mails.'}</p>
            </button>

            <button
              onClick={exportJSON}
              className="p-4 rounded-lg bg-[#0A0E17] border border-[#1E293B] hover:border-[#00E5FF] hover:bg-[#1E293B]/40 transition-all text-left group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <Download size={20} className="text-[#00E5FF] group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#111827] text-[#8A99AD] border border-[#1E293B]">
                  .JSON
                </span>
              </div>
              <h3 className="text-xs font-bold text-white font-heading">Dataset Completo JSON</h3>
              <p className="text-[11px] text-[#8A99AD] mt-1">Estrutura de dados com 12 referências auditadas e arquitetura societária.</p>
            </button>
          </div>
        </div>

        <div className="p-4 bg-[#0A0E17] border-t border-[#1E293B] flex items-center justify-between text-xs text-[#8A99AD]">
          <span className="font-mono">Documento institucional • Flex Ltd. Investor Relations</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#1E293B] hover:bg-[#2A374D] text-[#F4F6F8] rounded text-xs transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
