import React, { useState } from 'react';
import { 
  Calendar, 
  Hourglass, 
  TrendingDown, 
  TrendingUp, 
  ShieldCheck, 
  AlertTriangle, 
  Zap, 
  CheckCircle2, 
  Sliders, 
  ArrowRight,
  Clock
} from 'lucide-react';

interface ScenarioTimelineProps {
  onSelectSource: (sourceId: number) => void;
}

export function ScenarioTimeline({ onSelectSource }: ScenarioTimelineProps) {
  const [selectedHorizon, setSelectedHorizon] = useState<'both' | '1yr' | '5yr'>('both');
  const [stressScenario, setStressScenario] = useState<'base' | 'stress' | 'bull'>('base');

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/30 text-[10px] font-mono uppercase tracking-wider font-semibold">
                Modelagem Preditiva Estratégica
              </span>
            </div>
            <h2 className="text-base font-bold text-white uppercase tracking-wider mt-1 flex items-center gap-2">
              <Calendar size={18} className="text-purple-400" />
              Projeção de Futuro: Cenários para 1 Ano e 5 Anos
            </h2>
            <p className="text-xs text-zinc-400">
              Análise dos impactos da cisão societária (2027) e da normalização do ciclo de investimentos em inteligência artificial (2026–2031)
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-zinc-950 p-1 rounded-md border border-zinc-800 text-xs">
            <button
              onClick={() => setSelectedHorizon('both')}
              className={`px-3 py-1 rounded transition-colors cursor-pointer ${
                selectedHorizon === 'both' ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              1 Ano & 5 Anos
            </button>
            <button
              onClick={() => setSelectedHorizon('1yr')}
              className={`px-3 py-1 rounded transition-colors cursor-pointer ${
                selectedHorizon === '1yr' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              1 Ano (2026–2027)
            </button>
            <button
              onClick={() => setSelectedHorizon('5yr')}
              className={`px-3 py-1 rounded transition-colors cursor-pointer ${
                selectedHorizon === '5yr' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              5 Anos (2026–2031)
            </button>
          </div>
        </div>
      </div>

      {/* Main Scenarios Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* 1-Year Scenario (2026 - 2027) */}
        {(selectedHorizon === 'both' || selectedHorizon === '1yr') && (
          <div className={`bg-zinc-900 border border-purple-900/50 rounded-lg p-6 flex flex-col justify-between relative overflow-hidden ${
            selectedHorizon === '1yr' ? 'lg:col-span-2' : ''
          }`}>
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between gap-2 mb-4 border-b border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <Clock size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-purple-400 font-semibold">Horizonte de Curto Prazo</span>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                      Cenário de 1 Ano (2026 – 2027: A Conclusão do Spin-off)
                    </h3>
                  </div>
                </div>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-zinc-800 text-purple-300 border border-purple-500/30">
                  Q1 2027
                </span>
              </div>

              {/* Items */}
              <div className="space-y-4 text-xs">
                
                {/* 1. Execução da Cisão */}
                <div className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-800/80">
                  <div className="flex items-center gap-2 font-bold text-zinc-200 mb-1">
                    <CheckCircle2 size={14} className="text-purple-400" />
                    <span>Execução da Cisão (Q1 2027)</span>
                  </div>
                  <p className="text-zinc-300 text-[11px] leading-relaxed">
                    A separação corporativa será concluída, dividindo os acionistas entre duas entidades independentes: a <strong className="text-cyan-300 font-medium">SpinCo</strong> (focada em data centers, refrigeração líquida e eletrificação de alta voltagem) e a <strong className="text-indigo-300 font-medium">RemainCo Flex</strong> (voltada para automação industrial, dispositivos médicos e eletrônica automotiva) [10, 11].
                  </p>
                </div>

                {/* 2. Riscos de Curto Prazo para SpinCo */}
                <div className="p-3.5 rounded-lg bg-amber-950/20 border border-amber-900/40">
                  <div className="flex items-center gap-2 font-bold text-amber-300 mb-1">
                    <AlertTriangle size={14} className="text-amber-400" />
                    <span>Riscos de Curto Prazo para a SpinCo</span>
                  </div>
                  <p className="text-zinc-300 text-[11px] leading-relaxed">
                    Com o CapEx projetado subindo para a faixa de <strong className="text-amber-300 font-mono">US$ 1,4 bilhão a US$ 1,6 bilhão</strong> no ano fiscal de 2027 [10, 11], o fluxo de caixa livre da SpinCo será temporariamente pressionado. Qualquer atraso no fornecimento de componentes de semicondutores ou desalinhamento nos prazos de implantação dos hiperescaladores poderá levar a correções acentuadas na cotação, visto que o preço atual não tolera falhas de execução [3, 8].
                  </p>
                </div>

                {/* 3. A Posição da RemainCo */}
                <div className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-800/80">
                  <div className="flex items-center gap-2 font-bold text-zinc-200 mb-1">
                    <ShieldCheck size={14} className="text-indigo-400" />
                    <span>A Posição da RemainCo</span>
                  </div>
                  <p className="text-zinc-300 text-[11px] leading-relaxed">
                    Liderada por <strong className="text-zinc-100">Michael Hartung</strong>, a RemainCo operará com margens mais previsíveis, dependendo menos do ciclo eufórico de IA e mantendo a estratégia de alocação de capital via recompra de ações e desalavancagem [5, 9, 11].
                  </p>
                </div>

              </div>
            </div>

            <div className="pt-3 mt-4 border-t border-zinc-800 flex items-center justify-between text-[10px] font-mono text-zinc-500">
              <span>Fontes Relacionadas: [3, 5, 8, 9, 10, 11]</span>
              <span className="text-purple-400">Impacto: Transição Estrutural</span>
            </div>
          </div>
        )}

        {/* 5-Year Scenario (2026 - 2031) */}
        {(selectedHorizon === 'both' || selectedHorizon === '5yr') && (
          <div className={`bg-zinc-900 border border-emerald-900/50 rounded-lg p-6 flex flex-col justify-between relative overflow-hidden ${
            selectedHorizon === '5yr' ? 'lg:col-span-2' : ''
          }`}>
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between gap-2 mb-4 border-b border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <Hourglass size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-emerald-400 font-semibold">Horizonte de Longo Prazo</span>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                      Cenário de 5 Anos (2026 – 2031: A Normalização do Ciclo)
                    </h3>
                  </div>
                </div>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-zinc-800 text-emerald-300 border border-emerald-500/30">
                  2026–2031
                </span>
              </div>

              {/* Items */}
              <div className="space-y-4 text-xs">
                
                {/* 1. Teste de Estresse de IA */}
                <div className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-800/80">
                  <div className="flex items-center gap-2 font-bold text-zinc-200 mb-1">
                    <TrendingDown size={14} className="text-amber-400" />
                    <span>Teste de Estresse de IA (2027–2029)</span>
                  </div>
                  <p className="text-zinc-300 text-[11px] leading-relaxed">
                    Caso ocorra uma desaceleração ou readequação nos investimentos em infraestrutura de IA ("estouro da bolha" por falta de monetização do software das Big Techs), a SpinCo passará por uma inevitável reprecificação de múltiplos, convergindo de patamares acima de 30x–50x P/E para <strong className="text-amber-300 font-mono">médias industriais (18x–22x P/E)</strong> [3, 4]. No entanto, seu valor intrínseco continuará respaldado pela demanda secular de longo prazo por modernização da rede elétrica e refrigeração de alta densidade [10].
                  </p>
                </div>

                {/* 2. Sustentabilidade Financeira (Graham & Dodd) */}
                <div className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-800/80">
                  <div className="flex items-center gap-2 font-bold text-zinc-200 mb-1">
                    <ShieldCheck size={14} className="text-emerald-400" />
                    <span>Sustentabilidade Financeira (Graham & Dodd)</span>
                  </div>
                  <p className="text-zinc-300 text-[11px] leading-relaxed">
                    A separação permitirá <strong className="text-emerald-300 font-medium">isolar o risco operacional</strong>. A RemainCo Flex manterá a característica de geradora sólida de caixa com baixo investimento intensivo de capital, enquanto a SpinCo buscará elevar suas margens líquidas históricas (atualmente em ~3,2% no consolidado) por meio de soluções proprietárias de maior valor agregado (como os módulos integrados da JetCool) [3, 8, 10].
                  </p>
                </div>

                {/* 3. Reversão à Média vs Demanda Secular */}
                <div className="p-3.5 rounded-lg bg-emerald-950/20 border border-emerald-900/40">
                  <div className="flex items-center gap-2 font-bold text-emerald-300 mb-1">
                    <TrendingUp size={14} className="text-emerald-400" />
                    <span>Respaldo de Valor Intrínseco</span>
                  </div>
                  <p className="text-zinc-300 text-[11px] leading-relaxed">
                    Mesmo com a contração de múltiplos após o ciclo de euforia, a infraestrutura física de energia (módulos de alta voltagem) e resfriamento líquido continuará essencial para suportar o consumo elétrico global de data centers.
                  </p>
                </div>

              </div>
            </div>

            <div className="pt-3 mt-4 border-t border-zinc-800 flex items-center justify-between text-[10px] font-mono text-zinc-500">
              <span>Fontes Relacionadas: [3, 4, 8, 10]</span>
              <span className="text-emerald-400">Impacto: Maturação e Valor Intrínseco</span>
            </div>
          </div>
        )}

      </div>

      {/* Interactive Stress Tester Box */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Sliders size={16} className="text-amber-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">
              Simulador de Teste de Estresse de Mercado (2027–2029)
            </h3>
          </div>

          <div className="flex items-center gap-1 bg-zinc-900 p-1 rounded border border-zinc-800 text-xs">
            <button
              onClick={() => setStressScenario('stress')}
              className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                stressScenario === 'stress' ? 'bg-red-500/20 text-red-300 font-semibold border border-red-500/30' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Desaceleração de IA (-35%)
            </button>
            <button
              onClick={() => setStressScenario('base')}
              className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                stressScenario === 'base' ? 'bg-zinc-800 text-zinc-100 font-semibold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Cenário Base (Guidance)
            </button>
            <button
              onClick={() => setStressScenario('bull')}
              className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                stressScenario === 'bull' ? 'bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Hipercrescimento (+85%)
            </button>
          </div>
        </div>

        {/* Dynamic Simulator Output */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-zinc-900 rounded border border-zinc-800">
            <span className="text-[10px] font-mono uppercase text-zinc-400">Múltiplo Projetado P/E (SpinCo)</span>
            <div className="text-lg font-bold font-mono mt-1 text-white">
              {stressScenario === 'stress' ? '18x – 22x P/E' : stressScenario === 'base' ? '30x – 38x P/E' : '50x – 65x P/E'}
            </div>
            <p className="text-[11px] text-zinc-400 mt-1">
              {stressScenario === 'stress' ? 'Convergência para a média histórica industrial (Graham & Dodd).' : stressScenario === 'base' ? 'Precificação padrão de tecnologia de crescimento.' : 'Prêmio extremo de pure-play de IA.'}
            </p>
          </div>

          <div className="p-3 bg-zinc-900 rounded border border-zinc-800">
            <span className="text-[10px] font-mono uppercase text-zinc-400">Fluxo de Caixa Livre (FCF 2027)</span>
            <div className="text-lg font-bold font-mono mt-1 text-white">
              {stressScenario === 'stress' ? 'US$ 350M – 450M' : stressScenario === 'base' ? 'US$ 580M – 700M' : 'US$ 900M – 1,1B'}
            </div>
            <p className="text-[11px] text-zinc-400 mt-1">
              {stressScenario === 'stress' ? 'Pressionado pelo CapEx elevado de US$ 1,5B e receitas abaixo do teto.' : stressScenario === 'base' ? 'Absorve CapEx de US$ 1,4B-1,6B com retorno operacional saudável.' : 'Forte alavancagem operacional superando o investimento.'}
            </p>
          </div>

          <div className="p-3 bg-zinc-900 rounded border border-zinc-800">
            <span className="text-[10px] font-mono uppercase text-zinc-400">Estabilidade da RemainCo</span>
            <div className="text-lg font-bold font-mono mt-1 text-emerald-400">
              {stressScenario === 'stress' ? 'Alta (Buffer Defensivo)' : 'Constante (~$800M FCF)'}
            </div>
            <p className="text-[11px] text-zinc-400 mt-1">
              {stressScenario === 'stress' ? 'Permanece imune ao choque de IA, garantindo recompra contínua de ações.' : 'Mantém margens estáveis e dividendos/buybacks com baixo CapEx.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
