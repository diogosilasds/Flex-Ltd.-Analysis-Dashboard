import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { VerifiedDataItem } from '../../types/financial';
import { getSeverityBadgeClass, getDimensionBadgeClass } from '../../utils/badgeStyles';

interface DataTableRowProps {
  key?: React.Key;
  item: VerifiedDataItem;
  onSelectSource: (sourceId: number) => void;
}

export function DataTableRow({ item, onSelectSource }: DataTableRowProps) {
  return (
    <tr className="hover:bg-[#1E293B]/40 transition-colors group">
      {/* 1. ID Auditado */}
      <td className="py-3 px-3.5 2xl:py-4 2xl:px-4 font-mono text-[11px] 2xl:text-xs text-[#00E5FF] font-semibold whitespace-nowrap">
        <span className="bg-[#0A0E17] px-2 py-0.5 rounded border border-[#1E293B]">
          #{item.id}
        </span>
      </td>

      {/* 2. Dimensão Financeira & Categoria */}
      <td className="py-3 px-3.5 2xl:py-4 2xl:px-4 whitespace-nowrap">
        <span className={`text-[10px] 2xl:text-xs font-mono font-medium px-2 py-0.5 rounded border ${getDimensionBadgeClass(item.financialDimension)} block w-max`}>
          {item.financialDimension}
        </span>
        <span className="text-[11px] 2xl:text-xs text-[#8A99AD] font-sans mt-0.5 block">
          {item.category}
        </span>
      </td>

      {/* 3. Dado / Informação Verificada */}
      <td className="py-3 px-3.5 2xl:py-4 2xl:px-4 text-xs 2xl:text-sm font-semibold text-[#F4F6F8]">
        {item.dataPoint}
      </td>

      {/* 4. Valor em Destaque */}
      <td className="py-3 px-3.5 2xl:py-4 2xl:px-4 whitespace-nowrap">
        <span className={`inline-block font-mono text-xs 2xl:text-sm font-bold px-2.5 py-1 rounded-md border ${getSeverityBadgeClass(item.severity)}`}>
          {item.highlightValue}
        </span>
      </td>

      {/* 5. Explicação / Contexto */}
      <td className="py-3 px-3.5 2xl:py-4 2xl:px-4 text-xs 2xl:text-sm text-[#8A99AD] leading-relaxed max-w-md 2xl:max-w-lg">
        {item.explanation}
      </td>

      {/* 6. Fontes Auditadas */}
      <td className="py-3 px-3.5 2xl:py-4 2xl:px-4 whitespace-nowrap text-center">
        <div className="flex items-center justify-center gap-1">
          {item.sources.map((srcId) => (
            <button
              key={srcId}
              onClick={() => onSelectSource(srcId)}
              className="text-[10px] 2xl:text-xs font-mono font-bold px-2 py-1 rounded bg-[#0A0E17] text-[#00E5FF] hover:bg-[#00E5FF] hover:text-[#0A0E17] border border-[#1E293B] hover:border-[#00E5FF] transition-all cursor-pointer shadow-xs min-h-[28px]"
              title={`Ver Fonte Oficial [${srcId}]`}
            >
              [{srcId}]
            </button>
          ))}
        </div>
      </td>

      {/* 7. Status */}
      <td className="py-3 px-3.5 2xl:py-4 2xl:px-4 whitespace-nowrap text-center">
        <span className="inline-flex items-center gap-1 text-[10px] 2xl:text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          <CheckCircle2 size={11} className="2xl:w-3.5 2xl:h-3.5" />
          Verificado
        </span>
      </td>
    </tr>
  );
}
