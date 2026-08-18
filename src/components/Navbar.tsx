import React, { useState } from 'react';
import { 
  Building2, 
  FileText, 
  FileSpreadsheet, 
  BookmarkCheck, 
  Download,
  Share2,
  TrendingUp,
  Cpu,
  Menu,
  X
} from 'lucide-react';

interface NavbarProps {
  onOpenSources: () => void;
  onOpenExport: () => void;
  onOpenBalanceSheet: () => void;
}

export function Navbar({ onOpenSources, onOpenExport, onOpenBalanceSheet }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0A0E17]/95 backdrop-blur-md border-b border-[#1E293B]">
      <div className="max-w-7xl 2xl:max-w-[1680px] 3xl:max-w-[2100px] mx-auto px-3 sm:px-6 lg:px-8 2xl:px-12 h-14 sm:h-16 2xl:h-20 flex items-center justify-between">
        
        {/* Canto superior esquerdo: Logotipo da Flex Ltd. em versão monocromática branca */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Flex Monochromatic Geometric Logo */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="w-6 h-6 sm:w-7 sm:h-7 2xl:w-9 2xl:h-9 bg-white rounded-sm flex items-center justify-center text-[#0A0E17] font-black text-xs sm:text-sm 2xl:text-base tracking-tighter shadow-sm flex-shrink-0">
                flx
              </div>
              <div className="flex flex-col">
                <span className="text-xs sm:text-sm 2xl:text-base font-black tracking-widest text-white uppercase font-heading leading-tight">
                  FLEX LTD.
                </span>
                <span className="text-[8px] sm:text-[9px] 2xl:text-xs font-mono text-[#8A99AD] tracking-wider uppercase -mt-0.5 whitespace-nowrap">
                  Corporate Portal • IR
                </span>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center ml-2 lg:ml-4 pl-2 lg:pl-4 border-l border-[#1E293B] gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] 2xl:text-xs font-mono bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse"></span>
              Spin-off Q1 2027
            </span>
          </div>
        </div>

        {/* Action Buttons Top Bar (Tablet, Laptop, TV) */}
        <div className="hidden sm:flex items-center gap-2 sm:gap-2.5 2xl:gap-4">
          <button
            onClick={onOpenBalanceSheet}
            className="flex items-center gap-1.5 px-3 py-1.5 2xl:px-4 2xl:py-2 text-xs 2xl:text-sm font-mono text-[#8A99AD] hover:text-[#00E5FF] hover:bg-[#111827] border border-[#1E293B] hover:border-[#00E5FF]/40 rounded-lg transition-colors cursor-pointer min-h-[38px] 2xl:min-h-[44px]"
          >
            <FileSpreadsheet size={15} className="text-[#00E5FF] 2xl:w-4 2xl:h-4" />
            <span>Balanço FY2026</span>
          </button>

          <button
            onClick={onOpenSources}
            className="flex items-center gap-1.5 px-3 py-1.5 2xl:px-4 2xl:py-2 text-xs 2xl:text-sm font-mono text-[#8A99AD] hover:text-white hover:bg-[#111827] border border-[#1E293B] hover:border-[#00E5FF]/40 rounded-lg transition-colors cursor-pointer min-h-[38px] 2xl:min-h-[44px]"
          >
            <BookmarkCheck size={15} className="text-[#00E5FF] 2xl:w-4 2xl:h-4" />
            <span className="hidden md:inline">Fontes</span>
            <span>[1–12]</span>
          </button>

          <button
            onClick={onOpenExport}
            className="flex items-center gap-1.5 px-3.5 py-1.5 2xl:px-5 2xl:py-2 text-xs 2xl:text-sm font-bold font-heading bg-[#00E5FF] text-[#0A0E17] hover:bg-[#00E5FF]/90 rounded-lg transition-all shadow-xs cursor-pointer min-h-[38px] 2xl:min-h-[44px]"
          >
            <Download size={15} className="2xl:w-4 2xl:h-4" />
            <span>Relatório PDF</span>
          </button>
        </div>

        {/* Mobile Quick Action Buttons (< 640px) */}
        <div className="flex sm:hidden items-center gap-1.5">
          <button
            onClick={onOpenSources}
            className="p-2 text-xs font-mono text-[#8A99AD] hover:text-[#00E5FF] bg-[#111827] border border-[#1E293B] rounded-lg min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
            title="Fontes Auditadas"
            aria-label="Fontes Auditadas"
          >
            <BookmarkCheck size={16} className="text-[#00E5FF]" />
          </button>

          <button
            onClick={onOpenExport}
            className="flex items-center gap-1 px-2.5 py-2 text-[11px] font-bold font-heading bg-[#00E5FF] text-[#0A0E17] rounded-lg min-h-[40px] cursor-pointer"
            aria-label="Baixar Relatório"
          >
            <Download size={14} />
            <span>PDF</span>
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-[#8A99AD] hover:text-white bg-[#111827] border border-[#1E293B] rounded-lg min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
            aria-label="Abrir Menu"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {isMobileMenuOpen && (
        <div className="sm:hidden bg-[#0D1321] border-b border-[#1E293B] px-4 py-3 space-y-2 animate-in slide-in-from-top duration-150">
          <div className="flex items-center justify-between pb-2 border-b border-[#1E293B]/60 text-[11px] font-mono text-[#8A99AD]">
            <span>NASDAQ: FLEX</span>
            <span className="text-[#00E5FF] font-semibold">Spin-off Q1 2027</span>
          </div>

          <div className="grid grid-cols-1 gap-2 pt-1">
            <button
              onClick={() => { onOpenBalanceSheet(); setIsMobileMenuOpen(false); }}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-[#111827] border border-[#1E293B] text-xs font-mono text-[#F4F6F8] hover:text-[#00E5FF] hover:border-[#00E5FF]/40 text-left min-h-[44px]"
            >
              <FileSpreadsheet size={16} className="text-[#00E5FF]" />
              <span>Acessar Balanço Patrimonial FY2026</span>
            </button>

            <button
              onClick={() => { onOpenSources(); setIsMobileMenuOpen(false); }}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-[#111827] border border-[#1E293B] text-xs font-mono text-[#F4F6F8] hover:text-[#00E5FF] hover:border-[#00E5FF]/40 text-left min-h-[44px]"
            >
              <BookmarkCheck size={16} className="text-[#00E5FF]" />
              <span>Inspecionar 12 Fontes Auditadas</span>
            </button>

            <button
              onClick={() => { onOpenExport(); setIsMobileMenuOpen(false); }}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-[#00E5FF] text-[#0A0E17] font-bold font-heading text-xs uppercase tracking-wider text-left min-h-[44px]"
            >
              <Download size={16} />
              <span>Exportar Dossiê do Spin-off (PDF & CSV)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
