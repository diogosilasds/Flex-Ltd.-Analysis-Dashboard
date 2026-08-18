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
import { REFERENCES_DATA } from '../data/flexData';

interface SourcesModalProps {
  isOpen: boolean;
  onClose: () => void;
  highlightSourceId?: number | null;
}

export function SourcesModal({ isOpen, onClose, highlightSourceId }: SourcesModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('Todos');

  if (!isOpen) return null;

  const types = ['Todos', 'SEC Filing', 'Earnings Release', 'Market Data', 'Literature', 'Press Release', 'Financial Report'];

  const filteredSources = REFERENCES_DATA.filter(ref => {
    const matchesSearch = searchTerm === '' ||
      ref.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ref.sourceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ref.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      `[${ref.id}]`.includes(searchTerm);

    const matchesType = selectedType === 'Todos' || ref.type === selectedType;

    return matchesSearch && matchesType;
  });

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'SEC Filing': return 'bg-[#00E5FF]/10 text-[#00E5FF] border-[#00E5FF]/30';
      case 'Earnings Release': return 'bg-[#00E5FF]/15 text-[#00E5FF] border-[#00E5FF]/30';
      case 'Market Data': return 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30';
      case 'Literature': return 'bg-[#FFB300]/10 text-[#FFB300] border-[#FFB300]/30';
      case 'Press Release': return 'bg-blue-500/10 text-blue-300 border-blue-500/30';
      default: return 'bg-[#1E293B] text-[#8A99AD] border-[#1E293B]';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        className="bg-[#111827] border border-[#1E293B] rounded-xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-[#F4F6F8]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 border-b border-[#1E293B] flex items-center justify-between bg-[#0A0E17]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF]">
              <BookmarkCheck size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#F4F6F8] font-heading flex items-center gap-2">
                Fontes e Referências Auditadas [1] a [12]
              </h2>
              <p className="text-xs text-[#8A99AD]">
                Documentos corporativos, SEC filings, relatórios de RI e literatura de Graham & Dodd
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

        {/* Filter and Search Bar */}
        <div className="p-3 border-b border-[#1E293B] bg-[#0D1321] flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A99AD]" />
            <input
              type="text"
              placeholder="Buscar por fonte, autor ou documento..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#0A0E17] border border-[#1E293B] rounded-md text-[#F4F6F8] placeholder-[#8A99AD] focus:outline-none focus:border-[#00E5FF]"
            />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-0.5">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-2.5 py-1 text-[11px] rounded transition-colors whitespace-nowrap cursor-pointer ${
                  selectedType === type
                    ? 'bg-[#00E5FF] text-[#0A0E17] font-bold'
                    : 'bg-[#1E293B] hover:bg-[#2A374D] text-[#8A99AD]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Source List */}
        <div className="p-4 overflow-y-auto space-y-3 flex-1 divide-y divide-[#1E293B]/60">
          {filteredSources.map((ref) => {
            const isHighlighted = highlightSourceId === ref.id;
            return (
              <div
                key={ref.id}
                id={`source-item-${ref.id}`}
                className={`pt-3 first:pt-0 p-3 rounded-lg transition-all ${
                  isHighlighted 
                    ? 'bg-[#00E5FF]/10 border border-[#00E5FF]/40 shadow-sm' 
                    : 'hover:bg-[#1E293B]/30'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded bg-[#0A0E17] text-[#00E5FF] font-mono text-xs font-bold flex items-center justify-center border border-[#1E293B]">
                      [{ref.id}]
                    </span>
                    <h3 className="text-xs font-bold text-[#F4F6F8] font-heading">{ref.title}</h3>
                  </div>

                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${getTypeBadge(ref.type)}`}>
                    {ref.type}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-[11px] font-mono text-[#8A99AD] mb-1.5">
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

                <p className="text-xs text-[#8A99AD] leading-relaxed pl-8">
                  {ref.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-[#0A0E17] border-t border-[#1E293B] flex items-center justify-between text-xs text-[#8A99AD]">
          <span className="font-mono text-[11px]">12/12 Documentos Oficiais Auditados</span>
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
