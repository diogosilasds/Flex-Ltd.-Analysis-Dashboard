import React from 'react';
import { StockPriceChart } from './StockPriceChart';
import { MarginBreakdownChart } from './MarginBreakdownChart';
import { SegmentRevenueChart } from './SegmentRevenueChart';

interface FinancialChartsProps {
  onSelectSource: (sourceId: number) => void;
}

export function FinancialCharts({ onSelectSource }: FinancialChartsProps) {
  return (
    <div className="space-y-6 sm:space-y-8 2xl:space-y-10">
      {/* 2 Principal Visual Modules: Stock Price & Capital Allocation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 2xl:gap-8">
        <StockPriceChart onSelectSource={onSelectSource} />
        <MarginBreakdownChart onSelectSource={onSelectSource} />
      </div>

      {/* Segment Revenue Composition Module */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 2xl:gap-8">
        <SegmentRevenueChart onSelectSource={onSelectSource} />
      </div>
    </div>
  );
}
