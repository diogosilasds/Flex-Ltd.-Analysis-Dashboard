import React, { useState } from 'react';
import { 
  SplitSquareHorizontal, 
  Cpu, 
  Factory
} from 'lucide-react';
import { SPINOFF_STRUCTURE } from '../../data/spinoff';
import { EntityCard } from './EntityCard';

interface SpinoffArchitectureProps {
  onSelectSource: (sourceId: number) => void;
}

export function SpinoffArchitecture({ onSelectSource }: SpinoffArchitectureProps) {
  const [selectedEntity, setSelectedEntity] = useState<'both' | 'spinco' | 'remainco'>('both');
  const { parent, spinCo, remainCo } = SPINOFF_STRUCTURE;

  return (
    <div className="space-y-6">
      {/* Structural Overview Diagram */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 sm:p-6 2xl:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-zinc-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[10px] 2xl:text-xs font-mono uppercase tracking-wider font-semibold">
                Anúncio de 5 de Maio de 2026 • Execução Q1 2027
              </span>
            </div>
            <h2 className="text-base sm:text-lg 2xl:text-xl font-bold text-white uppercase tracking-wider mt-1 flex items-center gap-2">
              <SplitSquareHorizontal size={18} className="text-cyan-400" />
              Arquitetura Societária: A Cisão Estrutural (Spin-Off)
            </h2>
            <p className="text-xs 2xl:text-sm text-zinc-400">
              Separação isenta de impostos (tax-free spin-off) criando duas empresas públicas com teses de investimento e perfis de risco distintos
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-zinc-950 p-1 rounded-md border border-zinc-800 text-xs 2xl:text-sm self-start md:self-auto">
            <button
              onClick={() => setSelectedEntity('both')}
              className={`px-3 py-1.5 rounded transition-colors cursor-pointer ${
                selectedEntity === 'both' ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Visão Completa
            </button>
            <button
              onClick={() => setSelectedEntity('spinco')}
              className={`px-3 py-1.5 rounded transition-colors cursor-pointer ${
                selectedEntity === 'spinco' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              SpinCo (CPI)
            </button>
            <button
              onClick={() => setSelectedEntity('remainco')}
              className={`px-3 py-1.5 rounded transition-colors cursor-pointer ${
                selectedEntity === 'remainco' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-semibold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              RemainCo (Tradicional)
            </button>
          </div>
        </div>

        {/* Visual Split Tree */}
        <div className="relative py-2">
          {/* Parent Node */}
          <div className="max-w-md mx-auto bg-zinc-950 border border-zinc-700 rounded-lg p-4 text-center shadow-lg relative z-10">
            <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">Ponto de Partida Consolidado</div>
            <h3 className="text-base 2xl:text-lg font-bold text-white mt-0.5">{parent.name}</h3>
            <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-zinc-800/80 text-[11px] 2xl:text-xs font-mono">
              <div>
                <span className="text-zinc-500 text-[10px] block">Receita FY26</span>
                <span className="text-zinc-200 font-semibold">{parent.revenue}</span>
              </div>
              <div>
                <span className="text-zinc-500 text-[10px] block">Margem Oper.</span>
                <span className="text-emerald-400 font-semibold">{parent.operMargin}</span>
              </div>
              <div>
                <span className="text-zinc-500 text-[10px] block">Recompras</span>
                <span className="text-blue-400 font-semibold">{parent.buybacks}</span>
              </div>
            </div>
            <div className="mt-2 text-[10px] font-mono text-zinc-400">
              Fontes: [5, 6, 10, 11]
            </div>
          </div>

          {/* Tree Connectors */}
          <div className="w-px h-8 bg-zinc-700 mx-auto my-1"></div>
          <div className="hidden sm:block w-3/4 h-px bg-zinc-700 mx-auto"></div>
          <div className="hidden sm:flex justify-between w-3/4 mx-auto">
            <div className="w-px h-6 bg-zinc-700"></div>
            <div className="w-px h-6 bg-zinc-700"></div>
          </div>
        </div>

        {/* Two Descendant Entities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
          
          {/* SpinCo Entity */}
          {(selectedEntity === 'both' || selectedEntity === 'spinco') && (
            <EntityCard
              entity={spinCo}
              type="spinco"
              icon={Cpu}
              badgeLabel="Pure-Play IA & Nuvem"
              quarterLabel="Q1 2027"
              avatarInitials="RA"
              roleLabel="CEO da SpinCo"
              themeColor="cyan"
              onSelectSource={onSelectSource}
              sources={[10, 11, 12]}
              actionLinkText="Ver Press Release Cisão"
              primarySourceId={10}
            />
          )}

          {/* RemainCo Entity */}
          {(selectedEntity === 'both' || selectedEntity === 'remainco') && (
            <EntityCard
              entity={remainCo}
              type="remainco"
              icon={Factory}
              badgeLabel="Operação Remanescente Estável"
              quarterLabel="Cash Cow"
              avatarInitials="MH"
              roleLabel="CEO da RemainCo"
              themeColor="indigo"
              onSelectSource={onSelectSource}
              sources={[10, 11]}
              actionLinkText="Ver Governança RemainCo"
              primarySourceId={11}
            />
          )}

        </div>
      </div>
    </div>
  );
}
