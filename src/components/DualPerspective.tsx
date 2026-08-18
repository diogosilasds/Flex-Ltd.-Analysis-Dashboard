import React, { useState } from 'react';
import { 
  Briefcase, 
  ShieldAlert, 
  TrendingUp, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  BookOpen, 
  Scale, 
  Cpu, 
  Zap,
  ArrowRight,
  Flame
} from 'lucide-react';
import { DUAL_PERSPECTIVE_DATA } from '../data/flexData';

interface DualPerspectiveProps {
  onSelectSource: (sourceId: number) => void;
}

export function DualPerspective({ onSelectSource }: DualPerspectiveProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'revathi' | 'mellody'>('all');

  return (
    <section className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30 font-semibold">
              Análise Estratégica & Governança
            </span>
            <span className="text-xs font-mono text-[#8A99AD]">Foco: Q1 2027 Spin-off</span>
          </div>
          <h2 className="text-base sm:text-lg font-bold uppercase tracking-wider text-[#F4F6F8] font-heading mt-1 flex items-center gap-2">
            <Scale size={20} className="text-[#00E5FF]" />
            Debate Executivo vs. Investidor de Valor
          </h2>
          <p className="text-xs text-[#8A99AD] max-w-3xl mt-0.5">
            Confronto direto entre a tese operacional de destravamento de valor da gestão executiva e o ceticismo analítico de Graham & Dodd sobre a precificação da ação em 2026.
          </p>
        </div>

        {/* View switcher */}
        <div className="grid grid-cols-3 sm:flex items-center gap-1 bg-[#111827] p-1 rounded-lg border border-[#1E293B] w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 text-xs font-mono rounded transition-colors cursor-pointer min-h-[36px] flex items-center justify-center text-center ${
              activeTab === 'all' ? 'bg-[#00E5FF] text-[#0A0E17] font-bold shadow-sm' : 'text-[#8A99AD] hover:text-white'
            }`}
          >
            Lado a Lado
          </button>
          <button
            onClick={() => setActiveTab('revathi')}
            className={`px-3 py-1.5 text-xs font-mono rounded transition-colors cursor-pointer min-h-[36px] flex items-center justify-center text-center ${
              activeTab === 'revathi' ? 'bg-[#00E5FF] text-[#0A0E17] font-bold shadow-sm' : 'text-[#8A99AD] hover:text-white'
            }`}
          >
            Visão Executiva
          </button>
          <button
            onClick={() => setActiveTab('mellody')}
            className={`px-3 py-1.5 text-xs font-mono rounded transition-colors cursor-pointer min-h-[36px] flex items-center justify-center text-center ${
              activeTab === 'mellody' ? 'bg-[#FFB300] text-[#0A0E17] font-bold shadow-sm' : 'text-[#8A99AD] hover:text-white'
            }`}
          >
            Lente de Valor
          </button>
        </div>
      </div>

      {/* Two Mirrored Columns Container */}
      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-2 gap-5 sm:gap-6 2xl:gap-8">
        
        {/* =========================================================
            CAIXA DA ESQUERDA: A Visão Operacional - Revathi Advaithi
           ========================================================= */}
        {(activeTab === 'all' || activeTab === 'revathi') && (
          <div className="bg-[#111827] border border-[#1E293B] border-l-4 border-l-[#00E5FF] rounded-xl lg:rounded-r-xl lg:rounded-l-none p-4 sm:p-6 2xl:p-8 shadow-xl flex flex-col justify-between relative overflow-hidden group">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#00E5FF]/5 rounded-full blur-3xl pointer-events-none"></div>

            <div>
              {/* Profile Card Header */}
              <div className="flex items-center gap-3.5 sm:gap-4 pb-4 border-b border-[#1E293B]">
                {/* Profile Photo / Avatar */}
                <div className="relative flex-shrink-0">
                  <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-full bg-gradient-to-tr from-[#00E5FF]/40 to-[#0A0E17] p-0.5 border-2 border-[#00E5FF]">
                    <div className="w-full h-full rounded-full bg-[#0A0E17] flex items-center justify-center text-[#00E5FF] font-bold font-heading text-base sm:text-lg">
                      RA
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 p-1 bg-[#0A0E17] rounded-full border border-[#00E5FF] text-[#00E5FF]">
                    <Cpu size={12} />
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] 2xl:text-xs font-mono uppercase px-2 py-0.5 rounded bg-[#00E5FF]/20 text-[#00E5FF] font-bold">
                      A Visão Operacional
                    </span>
                    <span className="text-[10px] 2xl:text-xs font-mono text-[#8A99AD]">Liderança Executiva</span>
                  </div>
                  <h3 className="text-sm sm:text-base 2xl:text-lg font-bold text-white font-heading mt-1">
                    Revathi Advaithi
                  </h3>
                  <p className="text-xs 2xl:text-sm text-[#8A99AD] font-mono">
                    CEO da Flex Ltd. & Futura CEO da SpinCo (CPI)
                  </p>
                </div>
              </div>

              {/* Tese Central */}
              <div className="mt-4 p-3 2xl:p-4 bg-[#0A0E17] rounded-lg border border-[#1E293B]">
                <span className="text-[10px] 2xl:text-xs font-mono uppercase text-[#00E5FF] font-bold tracking-wider">
                  Tese de Destravamento de Valor (Spin-Off 2027)
                </span>
                <p className="text-xs 2xl:text-sm text-[#F4F6F8] mt-1 italic leading-relaxed">
                  "O mercado subavaliava a Flex ao tratá-la como uma montadora clássica (EMS). O spin-off da unidade Cloud & Power Infrastructure (CPI) cria uma pure-play em aceleração de IA, permitindo precificação em múltiplos de hipercrescimento com alocação cirúrgica de capital."
                </p>
              </div>

              {/* Pilares Operacionais */}
              <div className="mt-5 space-y-3">
                <h4 className="text-xs 2xl:text-sm font-bold uppercase tracking-wider text-[#00E5FF] font-heading flex items-center gap-1.5">
                  <Zap size={14} />
                  Entregas Operacionais & Vetores de Escala
                </h4>

                <div className="space-y-2.5">
                  <div className="p-3 2xl:p-4 bg-[#0A0E17]/60 rounded-lg border border-[#1E293B] hover:border-[#00E5FF]/30 transition-colors">
                    <div className="flex items-center justify-between text-xs 2xl:text-sm font-bold text-white">
                      <span>Cisão Tax-Free Estruturada (Section 355)</span>
                      <span className="text-[10px] 2xl:text-xs font-mono text-[#00E5FF] font-semibold">Q1 2027</span>
                    </div>
                    <p className="text-xs 2xl:text-sm text-[#8A99AD] mt-1 leading-relaxed">
                      Separação corporativa isenta de tributação para os acionistas, permitindo que a SpinCo capte dívida independente sem onerar a RemainCo.
                    </p>
                  </div>

                  <div className="p-3 2xl:p-4 bg-[#0A0E17]/60 rounded-lg border border-[#1E293B] hover:border-[#00E5FF]/30 transition-colors">
                    <div className="flex items-center justify-between text-xs 2xl:text-sm font-bold text-white">
                      <span>Contratos com Hiperescaladores (Google Cloud)</span>
                      <span className="text-[10px] 2xl:text-xs font-mono text-[#00E5FF] font-semibold">Datacenters</span>
                    </div>
                    <p className="text-xs 2xl:text-sm text-[#8A99AD] mt-1 leading-relaxed">
                      Fornecimento direto de arquitetura de potência elétrica de alta densidade e integração de racks para clusters globais de treinamento de LLMs.
                    </p>
                  </div>

                  <div className="p-3 2xl:p-4 bg-[#0A0E17]/60 rounded-lg border border-[#1E293B] hover:border-[#00E5FF]/30 transition-colors">
                    <div className="flex items-center justify-between text-xs 2xl:text-sm font-bold text-white">
                      <span>Expansão Fabril Milpitas/CA & Cerebras CS-3</span>
                      <span className="text-[10px] 2xl:text-xs font-mono text-[#00E5FF] font-semibold">Expansão 7x</span>
                    </div>
                    <p className="text-xs 2xl:text-sm text-[#8A99AD] mt-1 leading-relaxed">
                      Multiplicação da capacidade de montagem e empacotamento do supercomputador Cerebras CS-3 na fábrica de ponta em Milpitas, Califórnia.
                    </p>
                  </div>

                  <div className="p-3 2xl:p-4 bg-[#0A0E17]/60 rounded-lg border border-[#1E293B] hover:border-[#00E5FF]/30 transition-colors">
                    <div className="flex items-center justify-between text-xs 2xl:text-sm font-bold text-white">
                      <span>Refrigeração Líquida Avançada JetCool</span>
                      <span className="text-[10px] 2xl:text-xs font-mono text-[#00E5FF] font-semibold">Resolução Térmica</span>
                    </div>
                    <p className="text-xs 2xl:text-sm text-[#8A99AD] mt-1 leading-relaxed">
                      Tecnologia de microconvecção para dissipação de calor em chips que consomem mais de 1000W, eliminando os gargalos térmicos em servidores de IA.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Sources */}
            <div className="mt-5 pt-3 border-t border-[#1E293B] flex items-center justify-between text-[11px] 2xl:text-xs font-mono text-[#8A99AD]">
              <span>Fontes da Gestão:</span>
              <div className="flex items-center gap-1">
                {[5, 7, 10, 11, 12].map((src) => (
                  <button
                    key={src}
                    onClick={() => onSelectSource(src)}
                    className="min-w-[24px] min-h-[24px] px-1.5 py-0.5 rounded bg-[#0A0E17] hover:bg-[#00E5FF]/20 hover:text-[#00E5FF] border border-[#1E293B] text-[#F4F6F8] cursor-pointer flex items-center justify-center"
                  >
                    [{src}]
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}


        {/* =========================================================
            CAIXA DA DIREITA: A Lente de Value Investing - Mellody Hobson
           ========================================================= */}
        {(activeTab === 'all' || activeTab === 'mellody') && (
          <div className="bg-[#111827] border border-[#1E293B] border-l-4 border-l-[#FFB300] rounded-xl lg:rounded-r-xl lg:rounded-l-none p-4 sm:p-6 2xl:p-8 shadow-xl flex flex-col justify-between relative overflow-hidden group">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#FFB300]/5 rounded-full blur-3xl pointer-events-none"></div>

            <div>
              {/* Profile Card Header */}
              <div className="flex items-center gap-3.5 sm:gap-4 pb-4 border-b border-[#1E293B]">
                {/* Profile Photo / Avatar */}
                <div className="relative flex-shrink-0">
                  <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-full bg-gradient-to-tr from-[#FFB300]/40 to-[#0A0E17] p-0.5 border-2 border-[#FFB300]">
                    <div className="w-full h-full rounded-full bg-[#0A0E17] flex items-center justify-center text-[#FFB300] font-bold font-heading text-base sm:text-lg">
                      MH
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 p-1 bg-[#0A0E17] rounded-full border border-[#FFB300] text-[#FFB300]">
                    <ShieldAlert size={12} />
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] 2xl:text-xs font-mono uppercase px-2 py-0.5 rounded bg-[#FFB300]/20 text-[#FFB300] font-bold">
                      A Lente de Value Investing
                    </span>
                    <span className="text-[10px] 2xl:text-xs font-mono text-[#8A99AD]">Graham & Dodd Principles</span>
                  </div>
                  <h3 className="text-sm sm:text-base 2xl:text-lg font-bold text-white font-heading mt-1">
                    Mellody Hobson
                  </h3>
                  <p className="text-xs 2xl:text-sm text-[#8A99AD] font-mono">
                    Investidora de Valor • Análise Crítica Fundamentalista
                  </p>
                </div>
              </div>

              {/* Tese Central */}
              <div className="mt-4 p-3 2xl:p-4 bg-[#0A0E17] rounded-lg border border-[#1E293B]">
                <span className="text-[10px] 2xl:text-xs font-mono uppercase text-[#FFB300] font-bold tracking-wider">
                  Diagnóstico de Risco & Ausência de Margem de Segurança
                </span>
                <p className="text-xs 2xl:text-sm text-[#F4F6F8] mt-1 italic leading-relaxed">
                  "A alta vertiginosa de 2026 não possui caráter defensivo. O mercado está precificando a perfeição na ação da Flex Ltd. a 58x P/E, ignorando a natureza cíclica da manufatura e o risco de compressão violenta de fluxo de caixa livre frente ao CapEx pesado."
                </p>
              </div>

              {/* Pontos Críticos de Risco */}
              <div className="mt-5 space-y-3">
                <h4 className="text-xs 2xl:text-sm font-bold uppercase tracking-wider text-[#FFB300] font-heading flex items-center gap-1.5">
                  <AlertTriangle size={14} />
                  Desmistificação da Hipótese & Riscos Estruturais
                </h4>

                <div className="space-y-2.5">
                  <div className="p-3 2xl:p-4 bg-[#0A0E17]/60 rounded-lg border border-[#1E293B] hover:border-[#FFB300]/30 transition-colors">
                    <div className="flex items-center justify-between text-xs 2xl:text-sm font-bold text-white">
                      <span>Desmistificação da Hipótese Defensiva</span>
                      <span className="text-[10px] 2xl:text-xs font-mono text-[#FFB300] font-semibold">Beta Elevado</span>
                    </div>
                    <p className="text-xs 2xl:text-sm text-[#8A99AD] mt-1 leading-relaxed">
                      A subida de ~US$ 50 para US$ 135 foi fruto de pura especulação sobre o spin-off e inteligência artificial, e não de uma busca por refúgio de baixo risco.
                    </p>
                  </div>

                  <div className="p-3 2xl:p-4 bg-[#0A0E17]/60 rounded-lg border border-[#1E293B] hover:border-[#FFB300]/30 transition-colors">
                    <div className="flex items-center justify-between text-xs 2xl:text-sm font-bold text-white">
                      <span>Expansão Extrema de Múltiplos (P/E de 58x)</span>
                      <span className="text-[10px] 2xl:text-xs font-mono text-[#FFB300] font-semibold">12,5x → 58x</span>
                    </div>
                    <p className="text-xs 2xl:text-sm text-[#8A99AD] mt-1 leading-relaxed">
                      O múltiplo Preço/Lucro foi esticado para quase 5 vezes a média histórica de 12x a 14x do setor de EMS, eliminando qualquer margem de segurança.
                    </p>
                  </div>

                  <div className="p-3 2xl:p-4 bg-[#0A0E17]/60 rounded-lg border border-[#1E293B] hover:border-[#FFB300]/30 transition-colors">
                    <div className="flex items-center justify-between text-xs 2xl:text-sm font-bold text-white">
                      <span>Compressão de Fluxo de Caixa pelo CapEx</span>
                      <span className="text-[10px] 2xl:text-xs font-mono text-[#FFB300] font-semibold">US$ 1,5B CapEx</span>
                    </div>
                    <p className="text-xs 2xl:text-sm text-[#8A99AD] mt-1 leading-relaxed">
                      A necessidade de construir fábricas de refrigeração líquida e linhas de montagem limpas consumirá o caixa que antes bancava os US$ 944M em recompras.
                    </p>
                  </div>

                  <div className="p-3 2xl:p-4 bg-[#0A0E17]/60 rounded-lg border border-[#1E293B] hover:border-[#FFB300]/30 transition-colors">
                    <div className="flex items-center justify-between text-xs 2xl:text-sm font-bold text-white">
                      <span>Risco de Sobrecapacidade e Ajuste (2027–2029)</span>
                      <span className="text-[10px] 2xl:text-xs font-mono text-[#FFB300] font-semibold">Ciclo de IA</span>
                    </div>
                    <p className="text-xs 2xl:text-sm text-[#8A99AD] mt-1 leading-relaxed">
                      Se os hiperescaladores pausarem seus investimentos em datacenters para digerir capacidade entre 2027 e 2029, a SpinCo sofrerá desvalorização drástica.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Sources */}
            <div className="mt-5 pt-3 border-t border-[#1E293B] flex items-center justify-between text-[11px] 2xl:text-xs font-mono text-[#8A99AD]">
              <span>Fontes da Análise de Valor:</span>
              <div className="flex items-center gap-1">
                {[1, 3, 4, 8].map((src) => (
                  <button
                    key={src}
                    onClick={() => onSelectSource(src)}
                    className="min-w-[24px] min-h-[24px] px-1.5 py-0.5 rounded bg-[#0A0E17] hover:bg-[#FFB300]/20 hover:text-[#FFB300] border border-[#1E293B] text-[#F4F6F8] cursor-pointer flex items-center justify-center"
                  >
                    [{src}]
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
