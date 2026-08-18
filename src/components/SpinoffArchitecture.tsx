import React, { useState } from 'react';
import { 
  SplitSquareHorizontal, 
  Cpu, 
  Factory, 
  UserCheck, 
  ShieldCheck, 
  TrendingUp, 
  AlertCircle, 
  Layers, 
  Flame, 
  Zap,
  Building,
  HeartPulse,
  Car,
  Bot
} from 'lucide-react';
import { SPINOFF_STRUCTURE } from '../data/flexData';

interface SpinoffArchitectureProps {
  onSelectSource: (sourceId: number) => void;
}

export function SpinoffArchitecture({ onSelectSource }: SpinoffArchitectureProps) {
  const [selectedEntity, setSelectedEntity] = useState<'both' | 'spinco' | 'remainco'>('both');
  const { parent, spinCo, remainCo } = SPINOFF_STRUCTURE;

  return (
    <div className="space-y-6">
      {/* Structural Overview Diagram */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-zinc-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono uppercase tracking-wider font-semibold">
                Anúncio de 5 de Maio de 2026 • Execução Q1 2027
              </span>
            </div>
            <h2 className="text-base font-bold text-white uppercase tracking-wider mt-1 flex items-center gap-2">
              <SplitSquareHorizontal size={18} className="text-cyan-400" />
              Arquitetura Societária: A Cisão Estrutural (Spin-Off)
            </h2>
            <p className="text-xs text-zinc-400">
              Separação isenta de impostos (tax-free spin-off) criando duas empresas públicas com teses de investimento e perfis de risco distintos
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-zinc-950 p-1 rounded-md border border-zinc-800 text-xs">
            <button
              onClick={() => setSelectedEntity('both')}
              className={`px-3 py-1 rounded transition-colors cursor-pointer ${
                selectedEntity === 'both' ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Visão Completa
            </button>
            <button
              onClick={() => setSelectedEntity('spinco')}
              className={`px-3 py-1 rounded transition-colors cursor-pointer ${
                selectedEntity === 'spinco' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              SpinCo (CPI)
            </button>
            <button
              onClick={() => setSelectedEntity('remainco')}
              className={`px-3 py-1 rounded transition-colors cursor-pointer ${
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
            <h3 className="text-base font-bold text-white mt-0.5">{parent.name}</h3>
            <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-zinc-800/80 text-[11px] font-mono">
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
            <div className="bg-zinc-950 border border-cyan-900/60 rounded-lg p-5 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-28 h-28 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

              <div>
                {/* Badge and Title */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold">
                      Pure-Play IA & Nuvem
                    </span>
                    <h4 className="text-base font-bold text-white mt-1.5 flex items-center gap-2">
                      <Cpu className="text-cyan-400" size={18} />
                      {spinCo.name}
                    </h4>
                  </div>
                  <span className="text-xs font-mono text-zinc-400 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
                    Q1 2027
                  </span>
                </div>

                {/* CEO Card */}
                <div className="bg-zinc-900/90 border border-zinc-800 rounded p-3 mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300 text-xs font-bold font-mono">
                      RA
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-500">Liderança Executiva</span>
                      <p className="text-xs font-bold text-zinc-100">{spinCo.ceo}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/60">
                    CEO da SpinCo
                  </span>
                </div>

                {/* Core Focus & Tech */}
                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-zinc-500 font-semibold">Foco Estratégico & Tecnologias</span>
                    <p className="text-zinc-300 mt-1 leading-relaxed">{spinCo.focus}</p>
                  </div>

                  <div className="p-3 rounded bg-zinc-900 border border-zinc-800/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400 text-[11px]">Projeção de Crescimento CPI:</span>
                      <span className="text-emerald-400 font-mono font-bold text-xs">{spinCo.growthProjection}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400 text-[11px]">CapEx FY2027 Projetado:</span>
                      <span className="text-amber-400 font-mono font-bold text-xs">{spinCo.capexProfile}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono uppercase text-zinc-500 font-semibold">Perfil Financeiro & Múltiplos</span>
                    <p className="text-zinc-300 mt-1 text-[11px] leading-relaxed">{spinCo.financialProfile}</p>
                  </div>

                  <div className="p-2.5 rounded bg-amber-950/20 border border-amber-900/40 text-[11px] text-amber-300">
                    <span className="font-semibold block mb-0.5">⚠️ Riscos de Curto Prazo:</span>
                    {spinCo.keyRisks}
                  </div>
                </div>
              </div>

              <div className="pt-3 mt-4 border-t border-zinc-800 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                <span>Fontes: [10, 11, 12]</span>
                <button
                  onClick={() => onSelectSource(10)}
                  className="text-cyan-400 hover:underline cursor-pointer"
                >
                  Ver Press Release Cisão →
                </button>
              </div>
            </div>
          )}

          {/* RemainCo Entity */}
          {(selectedEntity === 'both' || selectedEntity === 'remainco') && (
            <div className="bg-zinc-950 border border-indigo-900/60 rounded-lg p-5 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-28 h-28 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

              <div>
                {/* Badge and Title */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-semibold">
                      Operação Remanescente Estável
                    </span>
                    <h4 className="text-base font-bold text-white mt-1.5 flex items-center gap-2">
                      <Factory className="text-indigo-400" size={18} />
                      {remainCo.name}
                    </h4>
                  </div>
                  <span className="text-xs font-mono text-zinc-400 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
                    Cash Cow
                  </span>
                </div>

                {/* CEO Card */}
                <div className="bg-zinc-900/90 border border-zinc-800 rounded p-3 mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 text-xs font-bold font-mono">
                      MH
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-500">Liderança Executiva</span>
                      <p className="text-xs font-bold text-zinc-100">{remainCo.ceo}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-800/60">
                    CEO da RemainCo
                  </span>
                </div>

                {/* Core Focus & Sectors */}
                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-zinc-500 font-semibold">Foco Estratégico & Segmentos</span>
                    <p className="text-zinc-300 mt-1 leading-relaxed">{remainCo.focus}</p>
                  </div>

                  <div className="p-3 rounded bg-zinc-900 border border-zinc-800/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400 text-[11px]">Projeção de Crescimento:</span>
                      <span className="text-indigo-300 font-mono font-bold text-xs">{remainCo.growthProjection}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400 text-[11px]">Perfil de CapEx:</span>
                      <span className="text-emerald-400 font-mono font-bold text-xs">{remainCo.capexProfile}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono uppercase text-zinc-500 font-semibold">Perfil Financeiro & Geração de Caixa</span>
                    <p className="text-zinc-300 mt-1 text-[11px] leading-relaxed">{remainCo.financialProfile}</p>
                  </div>

                  <div className="p-2.5 rounded bg-zinc-900 border border-zinc-800 text-[11px] text-zinc-300">
                    <span className="font-semibold block mb-0.5 text-zinc-200">🛡️ Âncora de Proteção (Graham & Dodd):</span>
                    {remainCo.keyRisks}
                  </div>
                </div>
              </div>

              <div className="pt-3 mt-4 border-t border-zinc-800 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                <span>Fontes: [10, 11]</span>
                <button
                  onClick={() => onSelectSource(11)}
                  className="text-indigo-400 hover:underline cursor-pointer"
                >
                  Ver Governança RemainCo →
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
