import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { VerifiedDataItem } from '../../types/financial';
import { getSeverityBadgeClass, getDimensionBadgeClass } from '../../utils/badgeStyles';

interface DataCardMobileProps {
  key?: React.Key;
  item: VerifiedDataItem;
  onSelectSource: (sourceId: number) => void;
}

export function DataCardMobile({ item, onSelectSource }: DataCardMobileProps) {
  return (
    <div className="p-4 rounded-xl bg-[#0A0E17] border border-[#1E293B] space-y-3 shadow-md">
      {/* Card Header: ID, Dimension, Status */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-mono text-xs text-[#00E5FF] font-semibold bg-[#111827] px-2 py-0.5 rounded border border-[#1E293B]">
            #{item.id}
          </span>
          <span className={`text-[10px] font-mono font-medium px-2 py-0.5 rounded border ${getDimensionBadgeClass(item.financialDimension)}`}>
            {item.financialDimension}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          <CheckCircle2 size={11} />
          Verificado
        </span>
      </div>

      {/* Category & Title */}
      <div>
        <span className="text-[11px] text-[#8A99AD] font-mono block">
          {item.category}
        </span>
        <h4 className="text-xs sm:text-sm font-bold text-[#F4F6F8] mt-0.5">
          {item.dataPoint}
        </h4>
      </div>

      {/* Highlight Value */}
      <div className="pt-1">
        <span className={`inline-block font-mono text-xs sm:text-sm font-bold px-3 py-1.5 rounded-lg border ${getSeverityBadgeClass(item.severity)}`}>
          {item.highlightValue}
        </span>
      </div>

      {/* Explanation */}
      <p className="text-xs text-[#8A99AD] leading-relaxed pt-1">
        {item.explanation}
      </p>

      {/* Footer: Sources */}
      <div className="pt-3 border-t border-[#1E293B] flex items-center justify-between">
        <span className="text-[11px] font-mono text-[#8A99AD]">Fontes Oficiais:</span>
        <div className="flex items-center gap-1.5">
          {item.sources.map((srcId) => (
            <button
              key={srcId}
              onClick={() => onSelectSource(srcId)}
              className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#111827] text-[#00E5FF] hover:bg-[#00E5FF] hover:text-[#0A0E17] border border-[#1E293B] hover:border-[#00E5FF] transition-all cursor-pointer min-h-[32px] flex items-center justify-center"
            >
              [{srcId}]
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
