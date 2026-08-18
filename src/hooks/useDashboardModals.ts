import { useState, useCallback } from 'react';

export interface DashboardModalsState {
  isSourcesOpen: boolean;
  isExportOpen: boolean;
  isBalanceSheetOpen: boolean;
  highlightSourceId: number | null;
  openSources: (sourceId?: number | null) => void;
  closeSources: () => void;
  openExport: () => void;
  closeExport: () => void;
  openBalanceSheet: () => void;
  closeBalanceSheet: () => void;
}

export function useDashboardModals(): DashboardModalsState {
  const [isSourcesOpen, setIsSourcesOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isBalanceSheetOpen, setIsBalanceSheetOpen] = useState(false);
  const [highlightSourceId, setHighlightSourceId] = useState<number | null>(null);

  const openSources = useCallback((sourceId: number | null = null) => {
    setHighlightSourceId(sourceId);
    setIsSourcesOpen(true);
  }, []);

  const closeSources = useCallback(() => {
    setIsSourcesOpen(false);
  }, []);

  const openExport = useCallback(() => {
    setIsExportOpen(true);
  }, []);

  const closeExport = useCallback(() => {
    setIsExportOpen(false);
  }, []);

  const openBalanceSheet = useCallback(() => {
    setIsBalanceSheetOpen(true);
  }, []);

  const closeBalanceSheet = useCallback(() => {
    setIsBalanceSheetOpen(false);
  }, []);

  return {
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
  };
}
