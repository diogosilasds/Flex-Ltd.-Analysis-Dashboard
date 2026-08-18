import React, { useState } from 'react';
import { 
  X, 
  BookmarkCheck, 
  Search, 
  Building, 
  Calendar, 
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { REFERENCES_DATA } from '../../data/references';
import { getReferenceTypeBadgeClass } from '../../utils/badgeStyles';

interface SourcesModalProps {
  isOpen: boolean;
  onClose: () => void;
  highlightSourceId?: number | null;
}

export function SourcesModal({ isOpen, onClose, highlightSourceId }: SourcesModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('Todos');

  if (!isOpen) return null;

  const types = ['Todos', 'SEC Filing', 'Earnings Release', 'Market Data', 'Literature', 'Press Release'];

  const filteredSources = REFERENCES_DATA.filter(ref => {
    const matchesSearch = searchTerm === '' ||
      ref.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ref.sourceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ref.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      `[${ref.id}]`.includes(searchTerm);

    const matchesType = selectedType === 'Todos' || ref.type === selectedType;

    return matchesSearch && matchesType;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 lg:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
      <div 
        className="bg-[#111827] border border-[#1E293B] rounded-xl sm:rounded-2xl w-full max-w-3xl 2xl:max-w-4xl max-h-[88vh] sm:max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-[#F4F6F8]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-[#1E293B] flex items-center justify-between bg-[#0A0E17] gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 2xl:w-11 2xl:h-11 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] flex-shrink-0">
              <BookmarkCheck size={18} className="2xl:w-5 2xl:h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base 2xl:text-lg font-bold uppercase tracking-wider text-[#F4F6F8] font-heading flex items-center gap-2">
                Fontes e Referências Auditadas [1] a [12]
              </h2>
              <p className="text-xs 2xl:text-sm text-[#8A99AD]">
                Documentos corporativos, SEC filings, relatórios de RI e literatura de Graham & Dodd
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

        {/* Filter and Search Bar */}
        <div className="p-3 sm:p-4 border-b border-[#1E293B] bg-[#0D1321] flex flex-col sm:flex-row gap-2 sm:gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A99AD]" />
            <input
              type="text"
              placeholder="Buscar por fonte, autor ou documento..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs 2xl:text-sm bg-[#0A0E17] border border-[#1E293B] rounded-lg text-[#F4F6F8] placeholder-[#8A99AD] focus:outline-none focus:border-[#00E5FF]"
            />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-1 sm:py-0">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-2.5 2xl:px-3.5 py-1.5 text-[11px] 2xl:text-xs rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[32px] ${
                  selectedType === type
                    ? 'bg-[#00E5FF] text-[#0A0E17] font-bold shadow-xs'
                    : 'bg-[#1E293B] hover:bg-[#2A374D] text-[#8A99AD]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Source List */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1 divide-y divide-[#1E293B]/60">
          {filteredSources.map((ref) => {
            const isHighlighted = highlightSourceId === ref.id;
            return (
              <div
                key={ref.id}
                id={`source-item-${ref.id}`}
                className={`pt-3 first:pt-0 p-3 sm:p-4 rounded-xl transition-all ${
                  isHighlighted 
                    ? 'bg-[#00E5FF]/10 border border-[#00E5FF]/40 shadow-sm' 
                    : 'hover:bg-[#1E293B]/30'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-[#0A0E17] text-[#00E5FF] font-mono text-xs font-bold flex items-center justify-center border border-[#1E293B] flex-shrink-0">
                      [{ref.id}]
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-[#F4F6F8] font-heading">{ref.title}</h3>
                  </div>

                  <span className={`text-[10px] 2xl:text-xs font-mono px-2 py-0.5 rounded border ${getReferenceTypeBadgeClass(ref.type)} whitespace-nowrap`}>
                    {ref.type}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-[11px] 2xl:text-xs font-mono text-[#8A99AD] mb-1.5 flex-wrap">
                  <span className="flex items-center gap-1 text-[#F4F6F8]">
                    <Building size={12} className="text-[#8A99AD]" />
                    {ref.sourceName}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar size={12} className="text-[#8A99AD]" />
                    {ref.date}
                  </span>
                </div>

                <p className="text-xs 2xl:text-sm text-[#8A99AD] leading-relaxed mb-2">
                  {ref.description}
                </p>

                <div className="pt-2 border-t border-[#1E293B]/60 flex items-center justify-between text-[11px] 2xl:text-xs font-mono">
                  <span className="text-[#00E5FF] font-semibold">
                    Relevância: {ref.relevance || 'Alta (Auditoria Regulatória)'}
                  </span>

                  {ref.url && (
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#00E5FF] hover:underline flex items-center gap-1 cursor-pointer min-h-[30px]"
                    >
                      <span>Acessar Documento</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-[#1E293B] bg-[#0A0E17] flex items-center justify-between text-xs text-[#8A99AD]">
          <span>Total: {filteredSources.length} referências catalogadas</span>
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
