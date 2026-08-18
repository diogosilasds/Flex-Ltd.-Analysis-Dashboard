import React from 'react';
import { Navbar } from './Navbar';
import { HeroHeader } from './hero/HeroHeader';
import { KPIGrid } from './kpi/KPIGrid';
import { DataTableSection } from './table/DataTableSection';
import { FinancialCharts } from './charts/FinancialCharts';
import { DualPerspective } from './debate/DualPerspective';
import { VerdictSection } from './verdict/VerdictSection';
import { InstitutionalFooter } from './footer/InstitutionalFooter';
import { SourcesModal } from './modals/SourcesModal';
import { ExportModal } from './modals/ExportModal';
import { BalanceSheetModal } from './modals/BalanceSheetModal';
import { useDashboardModals } from '../hooks/useDashboardModals';

export function Dashboard() {
  const {
    isSourcesOpen,
    isExportOpen,
    isBalanceSheetOpen,
    highlightSourceId,
    openSources,
    closeSources,
    openExport,
    closeExport,
    openBalanceSheet,
    closeBalanceSheet
  } = useDashboardModals();

  return (
    <div className="min-h-screen bg-[#0A0E17] text-[#F4F6F8] flex flex-col selection:bg-[#00E5FF]/20 selection:text-[#00E5FF]">
      {/* Navigation Topbar */}
      <Navbar 
        onOpenSources={() => openSources(null)}
        onOpenExport={openExport}
        onOpenBalanceSheet={openBalanceSheet}
      />

      <main className="flex-1 max-w-7xl 2xl:max-w-[1680px] 3xl:max-w-[2100px] w-full mx-auto px-3.5 sm:px-6 lg:px-8 2xl:px-12 py-5 sm:py-8 2xl:py-12 space-y-8 sm:space-y-12 2xl:space-y-16">
        
        {/* 1. Cabeçalho Executivo (Hero Section) */}
        <HeroHeader 
          onOpenExport={openExport} 
          onOpenBalanceSheet={openBalanceSheet} 
        />

        {/* 2. Painel de Métricas e Tabela de Coleta de Dados */}
        <section id="metrics-and-table-section" className="space-y-6 sm:space-y-8 2xl:space-y-10">
          <KPIGrid onSelectSource={openSources} />
          <DataTableSection onSelectSource={openSources} />
        </section>

        {/* 3. Módulo Visual de Gráficos */}
        <section id="charts-module-section">
          <FinancialCharts onSelectSource={openSources} />
        </section>

        {/* 4. Bloco de Análise Estratégica, Debate de Personas e Arquitetura do Spin-off */}
        <section id="strategic-debate-section">
          <DualPerspective onSelectSource={openSources} />
        </section>

        {/* 5. Conclusão de Valuation & Rodapé Institucional */}
        <section id="conclusion-and-footer-section" className="space-y-6 sm:space-y-8 2xl:space-y-10">
          <VerdictSection />
          <InstitutionalFooter 
            onOpenBalanceSheet={openBalanceSheet} 
            onOpenSource={openSources} 
          />
        </section>

      </main>

      {/* Interactive Modals */}
      <SourcesModal 
        isOpen={isSourcesOpen} 
        onClose={closeSources} 
        highlightSourceId={highlightSourceId} 
      />

      <ExportModal 
        isOpen={isExportOpen} 
        onClose={closeExport} 
      />

      <BalanceSheetModal 
        isOpen={isBalanceSheetOpen} 
        onClose={closeBalanceSheet} 
      />
    </div>
  );
}
