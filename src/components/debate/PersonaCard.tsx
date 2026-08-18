import React from 'react';
import { LucideIcon, Quote } from 'lucide-react';
import { StrategicPersona } from '../../types/spinoff';

interface PersonaCardProps {
  persona: StrategicPersona;
  avatarInitials: string;
  themeColor: 'cyan' | 'amber';
  icon: LucideIcon;
  badgeLabel: string;
  onSelectSource: (sourceId: number) => void;
  sources: number[];
}

export function PersonaCard({
  persona,
  avatarInitials,
  themeColor,
  icon: Icon,
  badgeLabel,
  onSelectSource,
  sources
}: PersonaCardProps) {
  const isCyan = themeColor === 'cyan';

  const borderColor = isCyan ? 'border-[#00E5FF]/40' : 'border-[#FFB300]/40';
  const badgeBg = isCyan ? 'bg-[#00E5FF]/10 text-[#00E5FF] border-[#00E5FF]/30' : 'bg-[#FFB300]/10 text-[#FFB300] border-[#FFB300]/30';
  const avatarBg = isCyan ? 'bg-[#00E5FF]/20 border-[#00E5FF]/40 text-[#00E5FF]' : 'bg-[#FFB300]/20 border-[#FFB300]/40 text-[#FFB300]';
  const quoteColor = isCyan ? 'text-[#00E5FF]/40' : 'text-[#FFB300]/40';
  const pillarBorder = isCyan ? 'border-[#00E5FF]/20' : 'border-[#FFB300]/20';
  const statColor = isCyan ? 'text-[#00E5FF]' : 'text-[#FFB300]';

  return (
    <div className={`bg-[#0A0E17] border ${borderColor} rounded-xl p-4 sm:p-6 2xl:p-8 flex flex-col justify-between shadow-xl relative overflow-hidden`}>
      <div>
        {/* Top Identification Badge */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <div className={`w-10 h-10 2xl:w-12 2xl:h-12 rounded-full ${avatarBg} border flex items-center justify-center font-black font-mono text-sm 2xl:text-base`}>
              {avatarInitials}
            </div>
            <div>
              <span className={`text-[10px] 2xl:text-xs font-mono uppercase px-2 py-0.5 rounded border ${badgeBg} font-semibold`}>
                {badgeLabel}
              </span>
              <h3 className="text-sm sm:text-base 2xl:text-lg font-bold text-white font-heading mt-0.5">
                {persona.speaker}
              </h3>
            </div>
          </div>
          <Icon size={20} className={statColor} />
        </div>

        {/* Lens & Tagline */}
        <div className="mb-4">
          <span className="text-[11px] 2xl:text-xs font-mono text-[#8A99AD] uppercase block">
            {persona.lens}
          </span>
          <h4 className={`text-xs sm:text-sm 2xl:text-base font-bold ${statColor} mt-0.5`}>
            {persona.tagline}
          </h4>
        </div>

        {/* Quote */}
        <div className="relative p-3.5 2xl:p-4 rounded-lg bg-[#111827] border border-[#1E293B] mb-5">
          <Quote size={20} className={`absolute top-2 right-2 ${quoteColor} pointer-events-none`} />
          <p className="text-xs 2xl:text-sm text-[#F4F6F8] italic leading-relaxed">
            "{persona.quote}"
          </p>
        </div>

        {/* Strategic Pillars */}
        <div className="space-y-2.5">
          <span className="text-[10px] 2xl:text-xs font-mono uppercase text-[#8A99AD] font-semibold block tracking-wider">
            Pilares do Argumento:
          </span>
          {persona.pillars.map((p, idx) => (
            <div key={idx} className={`p-2.5 2xl:p-3 rounded-lg bg-[#111827] border ${pillarBorder} flex items-start justify-between gap-3`}>
              <div className="space-y-0.5">
                <span className="text-xs 2xl:text-sm font-bold text-white block">{p.title}</span>
                <p className="text-[11px] 2xl:text-xs text-[#8A99AD] leading-relaxed">{p.desc}</p>
              </div>
              <span className={`text-[10px] 2xl:text-xs font-mono font-bold ${statColor} whitespace-nowrap px-2 py-0.5 rounded bg-[#0A0E17] border border-[#1E293B] flex-shrink-0 mt-0.5`}>
                {p.stat}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Card Footer with Sources */}
      <div className="pt-4 mt-5 border-t border-[#1E293B] flex items-center justify-between text-[11px] 2xl:text-xs font-mono text-[#8A99AD]">
        <span>Fontes Fundamentais:</span>
        <div className="flex items-center gap-1.5">
          {sources.map((s) => (
            <button
              key={s}
              onClick={() => onSelectSource(s)}
              className={`font-bold px-2 py-0.5 rounded bg-[#111827] ${statColor} border border-[#1E293B] hover:border-current transition-colors cursor-pointer`}
            >
              [{s}]
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
