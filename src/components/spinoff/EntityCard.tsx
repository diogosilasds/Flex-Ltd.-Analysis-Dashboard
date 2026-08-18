import React from 'react';
import { LucideIcon } from 'lucide-react';
import { SpinoffEntity } from '../../types/spinoff';

interface EntityCardProps {
  entity: SpinoffEntity;
  type: 'spinco' | 'remainco';
  icon: LucideIcon;
  badgeLabel: string;
  quarterLabel: string;
  avatarInitials: string;
  roleLabel: string;
  themeColor: 'cyan' | 'indigo';
  onSelectSource: (sourceId: number) => void;
  sources: number[];
  actionLinkText: string;
  primarySourceId: number;
}

export function EntityCard({
  entity,
  type,
  icon: Icon,
  badgeLabel,
  quarterLabel,
  avatarInitials,
  roleLabel,
  themeColor,
  onSelectSource,
  sources,
  actionLinkText,
  primarySourceId
}: EntityCardProps) {
  const isCyan = themeColor === 'cyan';

  const borderColor = isCyan ? 'border-cyan-900/60' : 'border-indigo-900/60';
  const badgeStyle = isCyan ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40';
  const avatarStyle = isCyan ? 'bg-cyan-500/20 border-cyan-500/30 text-cyan-300' : 'bg-indigo-500/20 border-indigo-500/30 text-indigo-300';
  const iconColor = isCyan ? 'text-cyan-400' : 'text-indigo-400';
  const roleBadgeStyle = isCyan ? 'text-cyan-400 bg-cyan-950/60 border-cyan-800/60' : 'text-indigo-400 bg-indigo-950/60 border-indigo-800/60';
  const growthColor = isCyan ? 'text-emerald-400' : 'text-indigo-300';
  const capexColor = isCyan ? 'text-amber-400' : 'text-emerald-400';

  return (
    <div className={`bg-zinc-950 border ${borderColor} rounded-xl p-4 sm:p-5 2xl:p-7 flex flex-col justify-between relative overflow-hidden shadow-xl`}>
      <div className={`absolute top-0 right-0 w-28 h-28 ${isCyan ? 'bg-cyan-500/10' : 'bg-indigo-500/10'} rounded-full blur-2xl pointer-events-none`} />

      <div>
        {/* Badge and Title */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <span className={`text-[10px] 2xl:text-xs font-mono uppercase px-2 py-0.5 rounded border ${badgeStyle} font-semibold`}>
              {badgeLabel}
            </span>
            <h4 className="text-base sm:text-lg 2xl:text-xl font-bold text-white mt-1.5 flex items-center gap-2">
              <Icon className={iconColor} size={18} />
              {entity.name}
            </h4>
          </div>
          <span className="text-xs 2xl:text-sm font-mono text-zinc-400 bg-zinc-900 px-2.5 py-1 rounded border border-zinc-800 flex-shrink-0">
            {quarterLabel}
          </span>
        </div>

        {/* CEO Card */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-lg p-3 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-full ${avatarStyle} border flex items-center justify-center text-xs font-bold font-mono`}>
              {avatarInitials}
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono text-zinc-500">Liderança Executiva</span>
              <p className="text-xs 2xl:text-sm font-bold text-zinc-100">{entity.ceo}</p>
            </div>
          </div>
          <span className={`text-[10px] 2xl:text-xs font-mono px-2 py-0.5 rounded border ${roleBadgeStyle}`}>
            {roleLabel}
          </span>
        </div>

        {/* Core Focus & Tech */}
        <div className="space-y-3 text-xs 2xl:text-sm">
          <div>
            <span className="text-[10px] 2xl:text-xs font-mono uppercase text-zinc-500 font-semibold">Foco Estratégico & Segmentos</span>
            <p className="text-zinc-300 mt-1 leading-relaxed">{entity.focus}</p>
          </div>

          <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-zinc-400 text-[11px] 2xl:text-xs">Projeção de Crescimento:</span>
              <span className={`${growthColor} font-mono font-bold text-xs 2xl:text-sm`}>{entity.growthProjection}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-400 text-[11px] 2xl:text-xs">Perfil de CapEx:</span>
              <span className={`${capexColor} font-mono font-bold text-xs 2xl:text-sm`}>{entity.capexProfile}</span>
            </div>
          </div>

          <div>
            <span className="text-[10px] 2xl:text-xs font-mono uppercase text-zinc-500 font-semibold">Perfil Financeiro & Múltiplos</span>
            <p className="text-zinc-300 mt-1 text-[11px] 2xl:text-xs leading-relaxed">{entity.financialProfile}</p>
          </div>

          {isCyan ? (
            <div className="p-2.5 rounded bg-amber-950/20 border border-amber-900/40 text-[11px] 2xl:text-xs text-amber-300">
              <span className="font-semibold block mb-0.5">⚠️ Riscos de Curto Prazo:</span>
              {entity.keyRisks}
            </div>
          ) : (
            <div className="p-2.5 rounded bg-zinc-900 border border-zinc-800 text-[11px] 2xl:text-xs text-zinc-300">
              <span className="font-semibold block mb-0.5 text-zinc-200">🛡️ Âncora de Proteção (Graham & Dodd):</span>
              {entity.keyRisks}
            </div>
          )}
        </div>
      </div>

      <div className="pt-3 mt-4 border-t border-zinc-800 flex items-center justify-between text-[10px] 2xl:text-xs font-mono text-zinc-500">
        <span>Fontes: [{sources.join(', ')}]</span>
        <button
          onClick={() => onSelectSource(primarySourceId)}
          className={`${isCyan ? 'text-cyan-400' : 'text-indigo-400'} hover:underline cursor-pointer`}
        >
          {actionLinkText} →
        </button>
      </div>
    </div>
  );
}
