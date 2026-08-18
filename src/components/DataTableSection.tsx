import React, { useState, useMemo } from 'react';
import { 
  FileSpreadsheet, 
  Search, 
  Copy, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  AlertTriangle, 
  CheckCircle2,
  Filter
} from 'lucide-react';
import { VERIFIED_DATA, VerifiedDataItem } from '../data/flexData';

interface DataTableSectionProps {
  onSelectSource: (sourceId: number) => void;
  externalSearch?: string;
}

export function DataTableSection({ onSelectSource, externalSearch = '' }: DataTableSectionProps) {
  const [localSearch, setLocalSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('Todos');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const effectiveSearch = externalSearch || localSearch;
  const categories = ['Todos', 'Valuation', 'DRE / Margens', 'Balanço & Caixa', 'Governança & Spin-off', 'CapEx & IA'];

  const filteredData = useMemo(() => {
    return VERIFIED_DATA.filter((item) => {
      const matchesSearch = effectiveSearch === '' ||
        item.category.toLowerCase().includes(effectiveSearch.toLowerCase()) ||
        item.dataPoint.toLowerCase().includes(effectiveSearch.toLowerCase()) ||
        item.explanation.toLowerCase().includes(effectiveSearch.toLowerCase()) ||
        item.highlightValue.toLowerCase().includes(effectiveSearch.toLowerCase());

      const matchesFilter = selectedFilter === 'Todos' || item.financialDimension === selectedFilter;

      return matchesSearch && matchesFilter;
    });
  }, [effectiveSearch, selectedFilter]);

  const handleCopy = (item: VerifiedDataItem) => {
    const text = `${item.category}: ${item.dataPoint} (${item.highlightValue}) | ${item.explanation} [Fontes: ${item.sources.join(', ')}]`;
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="bg-[#111827] border border-[#1E293B] rounded-xl overflow-hidden shadow-lg">
      {/* Table Header Controls */}
      <div className="p-4 sm:p-5 border-b border-[#1E293B] bg-[#0A0E17] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#F4F6F8] font-heading flex items-center gap-2">
              <FileSpreadsheet size={18} className="text-[#00E5FF]" />
              Tabela de Coleta e Verificação de Dados
            </h2>
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-[#1E293B] text-[#00E5FF] font-semibold">
              {filteredData.length} Itens
            </span>
          </div>
          <p className="text-xs text-[#8A99AD] mt-1">
            Matriz completa de valuation, múltiplos P/E, margens, liderança corporativa e projeções de infraestrutura de IA
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A99AD]" />
            <input
              type="text"
              placeholder="Filtrar dados..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="pl-9 pr-3 py-1.5 text-xs bg-[#111827] border border-[#1E293B] rounded-md text-[#F4F6F8] placeholder-[#8A99AD] focus:outline-none focus:border-[#00E5FF] w-44 sm:w-56"
            />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-2.5 py-1 text-[11px] rounded transition-colors whitespace-nowrap cursor-pointer ${
                  selectedFilter === cat
                    ? 'bg-[#00E5FF] text-[#0A0E17] font-bold'
                    : 'bg-[#1E293B] hover:bg-[#2A374D] text-[#8A99AD]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop / Tablet Table View (md and above) */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#0D1321] border-b border-[#1E293B]">
              <th className="py-3.5 2xl:py-4 px-4 sm:px-6 2xl:px-8 w-1/4 text-[11px] 2xl:text-xs font-heading font-bold uppercase tracking-wider text-[#00E5FF]">
                Categoria
              </th>
              <th className="py-3.5 2xl:py-4 px-4 sm:px-6 2xl:px-8 w-1/3 text-[11px] 2xl:text-xs font-heading font-bold uppercase tracking-wider text-[#00E5FF]">
                Dado / Informação
              </th>
              <th className="py-3.5 2xl:py-4 px-4 sm:px-6 2xl:px-8 text-[11px] 2xl:text-xs font-heading font-bold uppercase tracking-wider text-[#00E5FF]">
                Explicação e Contexto de Negócio
              </th>
              <th className="py-3.5 2xl:py-4 px-3 w-24 text-center text-[10px] 2xl:text-xs font-mono uppercase tracking-wider text-[#8A99AD]">
                Fontes
              </th>
              <th className="py-3.5 2xl:py-4 px-3 w-16 text-center text-[10px] 2xl:text-xs font-mono uppercase tracking-wider text-[#8A99AD]">
                Ação
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1E293B]/70 font-sans text-xs 2xl:text-sm">
            {filteredData.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-[#8A99AD]">
                  Nenhum dado encontrado com os filtros selecionados.
                </td>
              </tr>
            ) : (
              filteredData.map((row) => (
                <tr 
                  key={row.id}
                  className={`hover:bg-[#1E293B]/30 transition-colors ${
                    row.severity === 'critical' ? 'bg-[#FFB300]/5' : row.severity === 'positive' ? 'bg-[#00E5FF]/5' : ''
                  }`}
                >
                  {/* Coluna 1: Categoria */}
                  <td className="py-3.5 2xl:py-4 px-4 sm:px-6 2xl:px-8 align-top">
                    <div className="flex items-center gap-1.5 font-bold text-white font-heading 2xl:text-sm">
                      {row.severity === 'critical' && <AlertTriangle size={14} className="text-[#FFB300] flex-shrink-0" />}
                      {row.severity === 'positive' && <CheckCircle2 size={14} className="text-[#00E5FF] flex-shrink-0" />}
                      <span>{row.category}</span>
                    </div>
                    <span className="inline-block mt-1.5 text-[10px] 2xl:text-xs font-mono px-2 py-0.5 rounded bg-[#0A0E17] text-[#8A99AD] border border-[#1E293B]">
                      {row.financialDimension}
                    </span>
                  </td>

                  {/* Coluna 2: Dado / Informação */}
                  <td className="py-3.5 2xl:py-4 px-4 sm:px-6 2xl:px-8 align-top">
                    <div className="font-mono text-sm 2xl:text-base font-bold text-[#F4F6F8] leading-snug">
                      {row.highlightValue}
                    </div>
                    <div className="text-xs 2xl:text-sm text-[#8A99AD] font-mono mt-1">
                      {row.dataPoint}
                    </div>
                  </td>

                  {/* Coluna 3: Explicação e Contexto de Negócio */}
                  <td className="py-3.5 2xl:py-4 px-4 sm:px-6 2xl:px-8 align-top text-[#F4F6F8] leading-relaxed">
                    <p>{row.explanation}</p>
                  </td>

                  {/* Coluna 4: Fontes */}
                  <td className="py-3.5 2xl:py-4 px-3 align-top text-center">
                    <div className="flex items-center justify-center gap-1 flex-wrap">
                      {row.sources.map((srcId) => (
                        <button
                          key={srcId}
                          onClick={() => onSelectSource(srcId)}
                          className="min-w-[26px] min-h-[24px] px-1.5 py-0.5 rounded bg-[#0A0E17] hover:bg-[#00E5FF]/20 hover:text-[#00E5FF] text-[#8A99AD] border border-[#1E293B] font-mono text-[10px] 2xl:text-xs transition-colors cursor-pointer"
                          title={`Ver fonte auditada [${srcId}]`}
                        >
                          [{srcId}]
                        </button>
                      ))}
                    </div>
                  </td>

                  {/* Coluna 5: Ação */}
                  <td className="py-3.5 2xl:py-4 px-3 align-top text-center">
                    <button
                      onClick={() => handleCopy(row)}
                      className="p-1.5 2xl:p-2 rounded text-[#8A99AD] hover:text-[#00E5FF] hover:bg-[#1E293B] transition-colors cursor-pointer min-w-[32px] min-h-[32px] inline-flex items-center justify-center"
                      title="Copiar dados"
                    >
                      {copiedId === row.id ? <Check size={15} className="text-[#00E5FF]" /> : <Copy size={15} />}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View (< md) */}
      <div className="block md:hidden divide-y divide-[#1E293B]/70">
        {filteredData.length === 0 ? (
          <div className="py-8 text-center text-xs text-[#8A99AD] px-4">
            Nenhum dado encontrado com os filtros selecionados.
          </div>
        ) : (
          filteredData.map((row) => (
            <div 
              key={row.id} 
              className={`p-4 space-y-2.5 transition-colors ${
                row.severity === 'critical' ? 'bg-[#FFB300]/5' : row.severity === 'positive' ? 'bg-[#00E5FF]/5' : 'bg-[#111827]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-white font-heading text-xs">
                    {row.severity === 'critical' && <AlertTriangle size={13} className="text-[#FFB300] flex-shrink-0" />}
                    {row.severity === 'positive' && <CheckCircle2 size={13} className="text-[#00E5FF] flex-shrink-0" />}
                    <span>{row.category}</span>
                  </div>
                  <span className="inline-block mt-1 text-[9px] font-mono px-2 py-0.5 rounded bg-[#0A0E17] text-[#8A99AD] border border-[#1E293B]">
                    {row.financialDimension}
                  </span>
                </div>
                
                <button
                  onClick={() => handleCopy(row)}
                  className="p-2 rounded text-[#8A99AD] hover:text-[#00E5FF] bg-[#0A0E17] border border-[#1E293B] min-w-[36px] min-h-[36px] flex items-center justify-center flex-shrink-0 cursor-pointer"
                  title="Copiar dados"
                  aria-label="Copiar dados"
                >
                  {copiedId === row.id ? <Check size={14} className="text-[#00E5FF]" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="bg-[#0A0E17] p-2.5 rounded-lg border border-[#1E293B]/80">
                <div className="font-mono text-sm font-bold text-[#00E5FF]">
                  {row.highlightValue}
                </div>
                <div className="text-[11px] text-[#8A99AD] font-mono mt-0.5">
                  {row.dataPoint}
                </div>
              </div>

              <p className="text-xs text-[#F4F6F8] leading-relaxed">
                {row.explanation}
              </p>

              <div className="flex items-center justify-between pt-1 border-t border-[#1E293B]/60 text-[10px] font-mono text-[#8A99AD]">
                <span>Fontes:</span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {row.sources.map((srcId) => (
                    <button
                      key={srcId}
                      onClick={() => onSelectSource(srcId)}
                      className="px-2 py-1 rounded bg-[#0A0E17] hover:bg-[#00E5FF]/20 text-[#00E5FF] border border-[#1E293B] min-h-[28px] flex items-center justify-center font-bold cursor-pointer"
                    >
                      [{srcId}]
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Table Footer */}
      <div className="p-4 bg-[#0A0E17] border-t border-[#1E293B] flex flex-col sm:flex-row items-center justify-between text-xs text-[#8A99AD] font-mono gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00E5FF]"></span>
          <span>Dados auditados e conciliados com demonstrações públicas da Flex Ltd.</span>
        </div>
        <div className="text-[11px]">
          Clique nas tags <span className="text-[#00E5FF] font-semibold">[1] a [12]</span> para inspecionar o documento original
        </div>
      </div>
    </section>
  );
}
