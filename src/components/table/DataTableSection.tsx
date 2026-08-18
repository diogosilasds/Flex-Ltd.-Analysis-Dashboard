import React, { useState } from 'react';
import { 
  Table, 
  Search, 
  Filter, 
  FileCheck2
} from 'lucide-react';
import { VERIFIED_DATA } from '../../data/verifiedMetrics';
import { DataTableRow } from './DataTableRow';
import { DataCardMobile } from './DataCardMobile';

interface DataTableSectionProps {
  onSelectSource: (sourceId: number) => void;
}

export function DataTableSection({ onSelectSource }: DataTableSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDimension, setSelectedDimension] = useState<string>('Todas');

  const dimensions = ['Todas', 'Valuation', 'DRE / Margens', 'Balanço & Caixa', 'Governança & Spin-off', 'CapEx & IA'];

  const filteredData = VERIFIED_DATA.filter(item => {
    const matchesSearch = searchTerm === '' || 
      item.dataPoint.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.explanation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.highlightValue.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDimension = selectedDimension === 'Todas' || item.financialDimension === selectedDimension;

    return matchesSearch && matchesDimension;
  });

  return (
    <div className="bg-[#111827] border border-[#1E293B] rounded-2xl shadow-2xl overflow-hidden">
      
      {/* Table Header with Search and Filter */}
      <div className="p-4 sm:p-6 2xl:p-8 border-b border-[#1E293B] bg-[#0D1321] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] 2xl:text-xs font-mono uppercase px-2.5 py-0.5 rounded-full bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30 font-semibold tracking-wider">
              Conciliação & Auditoria
            </span>
          </div>
          <h2 className="text-base sm:text-lg 2xl:text-xl font-bold uppercase tracking-wider text-[#F4F6F8] font-heading mt-1 flex items-center gap-2">
            <Table size={18} className="text-[#00E5FF] 2xl:w-5 2xl:h-5" />
            Matriz de Coleta e Verificação de Dados (11 Pontos Verificados)
          </h2>
          <p className="text-xs 2xl:text-sm text-[#8A99AD] mt-0.5">
            Cruzamento direto entre números corporativos auditados e referências regulatórias [1] a [12]
          </p>
        </div>

        {/* Search & Dimension Filters */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
          {/* Search Box */}
          <div className="relative flex-1 sm:w-64 2xl:w-72">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A99AD]" />
            <input
              type="text"
              placeholder="Buscar métrica, valor ou fonte..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs 2xl:text-sm bg-[#0A0E17] border border-[#1E293B] rounded-lg text-[#F4F6F8] placeholder-[#8A99AD] focus:outline-none focus:border-[#00E5FF] transition-colors"
            />
          </div>

          {/* Dimension Selector Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-1 sm:pb-0">
            {dimensions.map((dim) => (
              <button
                key={dim}
                onClick={() => setSelectedDimension(dim)}
                className={`px-2.5 2xl:px-3.5 py-1.5 2xl:py-2 text-[11px] 2xl:text-xs rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  selectedDimension === dim
                    ? 'bg-[#00E5FF] text-[#0A0E17] font-bold shadow-xs'
                    : 'bg-[#0A0E17] text-[#8A99AD] hover:text-[#F4F6F8] hover:bg-[#1E293B]'
                }`}
              >
                {dim}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Table View (Hidden on mobile) */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#1E293B] bg-[#0A0E17] text-[11px] 2xl:text-xs font-mono uppercase tracking-wider text-[#8A99AD]">
              <th className="py-3.5 px-3.5 2xl:py-4 2xl:px-4 font-semibold">ID</th>
              <th className="py-3.5 px-3.5 2xl:py-4 2xl:px-4 font-semibold">Dimensão / Categoria</th>
              <th className="py-3.5 px-3.5 2xl:py-4 2xl:px-4 font-semibold">Dado / Informação Verificada</th>
              <th className="py-3.5 px-3.5 2xl:py-4 2xl:px-4 font-semibold">Valor em Destaque</th>
              <th className="py-3.5 px-3.5 2xl:py-4 2xl:px-4 font-semibold">Explicação e Contexto Estratégico</th>
              <th className="py-3.5 px-3.5 2xl:py-4 2xl:px-4 font-semibold text-center">Fontes</th>
              <th className="py-3.5 px-3.5 2xl:py-4 2xl:px-4 font-semibold text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1E293B]/60 text-xs font-sans">
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <DataTableRow 
                  key={item.id} 
                  item={item} 
                  onSelectSource={onSelectSource} 
                />
              ))
            ) : (
              <tr>
                <td colSpan={7} className="py-8 text-center text-[#8A99AD] text-xs">
                  Nenhum dado encontrado para os critérios selecionados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List View (Visible on mobile only) */}
      <div className="md:hidden p-3.5 space-y-3">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <DataCardMobile 
              key={item.id} 
              item={item} 
              onSelectSource={onSelectSource} 
            />
          ))
        ) : (
          <div className="p-8 text-center text-[#8A99AD] text-xs">
            Nenhum dado encontrado para os critérios selecionados.
          </div>
        )}
      </div>

      {/* Table Footer */}
      <div className="p-3.5 sm:p-4 2xl:p-5 bg-[#0D1321] border-t border-[#1E293B] flex flex-col sm:flex-row items-center justify-between text-[11px] 2xl:text-xs font-mono text-[#8A99AD] gap-2">
        <div className="flex items-center gap-2">
          <FileCheck2 size={14} className="text-[#00E5FF] 2xl:w-4 2xl:h-4" />
          <span>Total de Métricas: {filteredData.length} de {VERIFIED_DATA.length} itens auditados</span>
        </div>
        <div>
          Norma de Referência: SEC Form 10-K & Graham/Dodd Security Analysis
        </div>
      </div>

    </div>
  );
}
