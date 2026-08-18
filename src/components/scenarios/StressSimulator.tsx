import React, { useState } from 'react';
import { Sliders } from 'lucide-react';
import { StressScenarioOption } from '../../types/scenarios';

export function StressSimulator() {
  const [stressScenario, setStressScenario] = useState<StressScenarioOption>('base');

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 sm:p-5 2xl:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Sliders size={16} className="text-amber-400 2xl:w-5 2xl:h-5" />
          <h3 className="text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-wider text-zinc-200 font-heading">
            Simulador de Teste de Estresse de Mercado (2027–2029)
          </h3>
        </div>

        <div className="flex items-center gap-1 bg-zinc-900 p-1 rounded-lg border border-zinc-800 text-xs 2xl:text-sm overflow-x-auto scrollbar-none">
          <button
            onClick={() => setStressScenario('stress')}
            className={`px-2.5 py-1.5 rounded transition-colors whitespace-nowrap cursor-pointer ${
              stressScenario === 'stress' ? 'bg-red-500/20 text-red-300 font-semibold border border-red-500/30' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Desaceleração de IA (-35%)
          </button>
          <button
            onClick={() => setStressScenario('base')}
            className={`px-2.5 py-1.5 rounded transition-colors whitespace-nowrap cursor-pointer ${
              stressScenario === 'base' ? 'bg-zinc-800 text-zinc-100 font-semibold' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Cenário Base (Guidance)
          </button>
          <button
            onClick={() => setStressScenario('bull')}
            className={`px-2.5 py-1.5 rounded transition-colors whitespace-nowrap cursor-pointer ${
              stressScenario === 'bull' ? 'bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Hipercrescimento (+85%)
          </button>
        </div>
      </div>

      {/* Dynamic Simulator Output */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 2xl:gap-4 text-xs 2xl:text-sm">
        <div className="p-3.5 2xl:p-4 bg-zinc-900 rounded-lg border border-zinc-800">
          <span className="text-[10px] 2xl:text-xs font-mono uppercase text-zinc-400">Múltiplo Projetado P/E (SpinCo)</span>
          <div className="text-lg 2xl:text-xl font-bold font-mono mt-1 text-white">
            {stressScenario === 'stress' ? '18x – 22x P/E' : stressScenario === 'base' ? '30x – 38x P/E' : '50x – 65x P/E'}
          </div>
          <p className="text-[11px] 2xl:text-xs text-zinc-400 mt-1">
            {stressScenario === 'stress' ? 'Convergência para a média histórica industrial (Graham & Dodd).' : stressScenario === 'base' ? 'Precificação padrão de tecnologia de crescimento.' : 'Prêmio extremo de pure-play de IA.'}
          </p>
        </div>

        <div className="p-3.5 2xl:p-4 bg-zinc-900 rounded-lg border border-zinc-800">
          <span className="text-[10px] 2xl:text-xs font-mono uppercase text-zinc-400">Fluxo de Caixa Livre (FCF 2027)</span>
          <div className="text-lg 2xl:text-xl font-bold font-mono mt-1 text-white">
            {stressScenario === 'stress' ? 'US$ 350M – 450M' : stressScenario === 'base' ? 'US$ 580M – 700M' : 'US$ 900M – 1,1B'}
          </div>
          <p className="text-[11px] 2xl:text-xs text-zinc-400 mt-1">
            {stressScenario === 'stress' ? 'Pressionado pelo CapEx elevado de US$ 1,5B e receitas abaixo do teto.' : stressScenario === 'base' ? 'Absorve CapEx de US$ 1,4B-1,6B com retorno operacional saudável.' : 'Forte alavancagem operacional superando o investimento.'}
          </p>
        </div>

        <div className="p-3.5 2xl:p-4 bg-zinc-900 rounded-lg border border-zinc-800">
          <span className="text-[10px] 2xl:text-xs font-mono uppercase text-zinc-400">Estabilidade da RemainCo</span>
          <div className="text-lg 2xl:text-xl font-bold font-mono mt-1 text-emerald-400">
            {stressScenario === 'stress' ? 'Alta (Buffer Defensivo)' : 'Constante (~$800M FCF)'}
          </div>
          <p className="text-[11px] 2xl:text-xs text-zinc-400 mt-1">
            {stressScenario === 'stress' ? 'Permanece imune ao choque de IA, garantindo recompra contínua de ações.' : 'Mantém margens estáveis e dividendos/buybacks com baixo CapEx.'}
          </p>
        </div>
      </div>
    </div>
  );
}
