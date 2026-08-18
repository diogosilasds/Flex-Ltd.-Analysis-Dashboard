import React, { useState } from 'react';
import { 
  Scale, 
  Cpu, 
  HelpCircle, 
  AlertTriangle
} from 'lucide-react';
import { DUAL_PERSPECTIVE_DATA } from '../../data/dualPerspective';
import { PersonaCard } from './PersonaCard';
import { SpinoffArchitecture } from '../spinoff/SpinoffArchitecture';
import { ScenarioTimeline } from '../scenarios/ScenarioTimeline';

interface DualPerspectiveProps {
  onSelectSource: (sourceId: number) => void;
}

export function DualPerspective({ onSelectSource }: DualPerspectiveProps) {
  const [activeTab, setActiveTab] = useState<'debate' | 'spinoff' | 'timeline'>('debate');
  const [selectedSpeaker, setSelectedSpeaker] = useState<'both' | 'revathi' | 'mellody'>('both');

  return (
    <div className="bg-[#111827] border border-[#1E293B] rounded-2xl p-4 sm:p-6 2xl:p-8 shadow-2xl space-y-6 sm:space-y-8">
      
      {/* Module Header with Sub-tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 sm:pb-6 border-b border-[#1E293B]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] 2xl:text-xs font-mono uppercase px-2.5 py-0.5 rounded-full bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30 font-semibold tracking-wider">
              Análise Qualitativa & Estratégica
            </span>
          </div>
          <h2 className="text-base sm:text-xl 2xl:text-2xl font-bold uppercase tracking-wider text-white font-heading mt-1 flex items-center gap-2">
            <Scale size={20} className="text-[#00E5FF] 2xl:w-6 2xl:h-6" />
            Debate Executivo vs. Investidor de Valor & Arquitetura Societária
          </h2>
          <p className="text-xs 2xl:text-sm text-[#8A99AD] mt-0.5">
            Confronto analítico: Tese de execução industrial de Revathi Advaithi vs. Princípios de Graham & Dodd por Mellody Hobson
          </p>
        </div>

        {/* 3 Main View Modes */}
        <div className="flex items-center gap-1.5 bg-[#0A0E17] p-1.5 rounded-xl border border-[#1E293B] text-xs 2xl:text-sm overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('debate')}
            className={`px-3.5 py-2 rounded-lg font-medium transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'debate'
                ? 'bg-[#00E5FF] text-[#0A0E17] font-bold shadow-xs'
                : 'text-[#8A99AD] hover:text-white hover:bg-[#1E293B]'
            }`}
          >
            Debate de Personas
          </button>
          <button
            onClick={() => setActiveTab('spinoff')}
            className={`px-3.5 py-2 rounded-lg font-medium transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'spinoff'
                ? 'bg-[#00E5FF] text-[#0A0E17] font-bold shadow-xs'
                : 'text-[#8A99AD] hover:text-white hover:bg-[#1E293B]'
            }`}
          >
            Arquitetura Societária (Spin-off)
          </button>
          <button
            onClick={() => setActiveTab('timeline')}
            className={`px-3.5 py-2 rounded-lg font-medium transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'timeline'
                ? 'bg-[#00E5FF] text-[#0A0E17] font-bold shadow-xs'
                : 'text-[#8A99AD] hover:text-white hover:bg-[#1E293B]'
            }`}
          >
            Cenários 1 Ano & 5 Anos
          </button>
        </div>
      </div>

      {/* Tab 1: Debate Mode */}
      {activeTab === 'debate' && (
        <div className="space-y-6">
          {/* Question / Context Banner */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#0A0E17] border border-[#1E293B] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono text-[#FFB300] uppercase font-semibold">
                <HelpCircle size={15} />
                <span>Pergunta Central da Análise</span>
              </div>
              <h3 className="text-sm sm:text-base 2xl:text-lg font-bold text-white font-heading">
                "{DUAL_PERSPECTIVE_DATA.question}"
              </h3>
              <p className="text-xs 2xl:text-sm text-[#8A99AD] max-w-3xl leading-relaxed">
                {DUAL_PERSPECTIVE_DATA.conclusion}
              </p>
            </div>

            {/* Persona Switcher Filter */}
            <div className="flex items-center gap-1 bg-[#111827] p-1 rounded-lg border border-[#1E293B] text-xs flex-shrink-0 self-start sm:self-center">
              <button
                onClick={() => setSelectedSpeaker('both')}
                className={`px-3 py-1.5 rounded transition-colors cursor-pointer ${
                  selectedSpeaker === 'both' ? 'bg-[#1E293B] text-white font-bold' : 'text-[#8A99AD] hover:text-white'
                }`}
              >
                Ambos Lado a Lado
              </button>
              <button
                onClick={() => setSelectedSpeaker('revathi')}
                className={`px-3 py-1.5 rounded transition-colors cursor-pointer ${
                  selectedSpeaker === 'revathi' ? 'bg-[#00E5FF]/20 text-[#00E5FF] font-bold border border-[#00E5FF]/30' : 'text-[#8A99AD] hover:text-white'
                }`}
              >
                Revathi Advaithi
              </button>
              <button
                onClick={() => setSelectedSpeaker('mellody')}
                className={`px-3 py-1.5 rounded transition-colors cursor-pointer ${
                  selectedSpeaker === 'mellody' ? 'bg-[#FFB300]/20 text-[#FFB300] font-bold border border-[#FFB300]/30' : 'text-[#8A99AD] hover:text-white'
                }`}
              >
                Mellody Hobson
              </button>
            </div>
          </div>

          {/* Two Personas Comparison Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Persona 1: Revathi Advaithi */}
            {(selectedSpeaker === 'both' || selectedSpeaker === 'revathi') && (
              <PersonaCard
                persona={DUAL_PERSPECTIVE_DATA.revathi}
                avatarInitials="RA"
                themeColor="cyan"
                icon={Cpu}
                badgeLabel="Liderança Executiva Flex Ltd."
                onSelectSource={onSelectSource}
                sources={[5, 6, 7, 10, 12]}
              />
            )}

            {/* Persona 2: Mellody Hobson */}
            {(selectedSpeaker === 'both' || selectedSpeaker === 'mellody') && (
              <PersonaCard
                persona={DUAL_PERSPECTIVE_DATA.mellody}
                avatarInitials="MH"
                themeColor="amber"
                icon={AlertTriangle}
                badgeLabel="Lente de Graham & Dodd"
                onSelectSource={onSelectSource}
                sources={[3, 4, 8]}
              />
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Spinoff Architecture Mode */}
      {activeTab === 'spinoff' && (
        <SpinoffArchitecture onSelectSource={onSelectSource} />
      )}

      {/* Tab 3: Timeline & Stress Test Mode */}
      {activeTab === 'timeline' && (
        <ScenarioTimeline onSelectSource={onSelectSource} />
      )}

    </div>
  );
}
