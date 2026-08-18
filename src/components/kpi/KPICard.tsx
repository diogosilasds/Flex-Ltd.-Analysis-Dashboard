import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface KPICardProps {
  icon: LucideIcon;
  iconBgColor?: string;
  iconColor?: string;
  badgeText: string;
  badgeStyle?: string;
  title: string;
  value: string;
  valueColor?: string;
  contextText: string;
  metaText: string;
  sources: number[];
  onSelectSource: (sourceId: number) => void;
  accentBorderHover?: string;
}

export function KPICard({
  icon: Icon,
  iconBgColor = 'bg-[#00E5FF]/10',
  iconColor = 'text-[#00E5FF]',
  badgeText,
  badgeStyle = 'bg-[#00E5FF]/10 text-[#00E5FF] border-[#00E5FF]/30',
  title,
  value,
  valueColor = 'text-[#00E5FF]',
  contextText,
  metaText,
  sources,
  onSelectSource,
  accentBorderHover = 'hover:border-[#00E5FF]/60'
}: KPICardProps) {
  return (
    <div className={`p-4 sm:p-5 2xl:p-7 rounded-xl bg-[#111827] border border-[#1E293B] ${accentBorderHover} transition-all duration-200 flex flex-col justify-between shadow-xl relative overflow-hidden group`}>
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className={`w-9 h-9 sm:w-10 sm:h-10 2xl:w-12 2xl:h-12 rounded-lg ${iconBgColor} flex items-center justify-center ${iconColor} border border-[#1E293B] group-hover:scale-105 transition-transform flex-shrink-0`}>
            <Icon size={18} className="2xl:w-6 2xl:h-6" />
          </div>
          <span className={`text-[10px] 2xl:text-xs font-mono uppercase px-2.5 py-0.5 rounded-full border ${badgeStyle} font-semibold text-right truncate max-w-[170px]`}>
            {badgeText}
          </span>
        </div>

        <h3 className="text-xs sm:text-sm 2xl:text-base font-bold text-[#F4F6F8] font-heading uppercase tracking-wide">
          {title}
        </h3>

        <div className={`text-2xl sm:text-3xl lg:text-4xl 2xl:text-5xl font-black font-mono tracking-tight mt-1 sm:mt-2 ${valueColor}`}>
          {value}
        </div>

        <p className="text-xs 2xl:text-sm text-[#8A99AD] mt-2 leading-relaxed">
          {contextText}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#1E293B] flex items-center justify-between text-[11px] 2xl:text-xs font-mono">
        <span className="text-[#8A99AD] truncate max-w-[65%]">{metaText}</span>
        <div className="flex items-center gap-1 flex-shrink-0">
          {sources.map((s) => (
            <button
              key={s}
              onClick={() => onSelectSource(s)}
              className="text-[#00E5FF] hover:underline font-bold px-1 py-0.5 rounded hover:bg-[#00E5FF]/10 transition-colors cursor-pointer"
            >
              [{s}]
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
