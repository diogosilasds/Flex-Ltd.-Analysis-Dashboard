import React from 'react';

export function VerdictSection() {
  return (
    <div className="bg-[#111827] border border-[#1E293B] rounded-2xl p-5 sm:p-8 lg:p-10 2xl:p-12 shadow-2xl relative overflow-hidden">
      {/* Top Badge */}
      <div className="flex items-center justify-center gap-2 mb-3 sm:mb-4">
        <span className="text-[10px] sm:text-[11px] 2xl:text-xs font-mono uppercase px-3 py-1 rounded-full bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30 font-bold tracking-widest text-center">
          Síntese do Diagnóstico Estratégico (2026–2031)
        </span>
      </div>

      {/* Centralized Diagnostic Title */}
      <h2 className="text-lg sm:text-2xl lg:text-3xl 2xl:text-4xl font-black uppercase text-center text-white font-heading max-w-3xl 2xl:max-w-4xl mx-auto">
        Veredito de Valuation & Perspectiva Fundamentalista
      </h2>

      {/* As 3 Conclusões Finais */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 2xl:gap-8 mt-6 sm:mt-8">
        {/* Conclusão 1: Ausência de Caráter Defensivo na Alta */}
        <div className="p-4 sm:p-5 2xl:p-7 rounded-xl bg-[#0A0E17] border border-[#1E293B] flex flex-col justify-between group hover:border-[#00E5FF]/40 transition-colors">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-6 h-6 2xl:w-7 2xl:h-7 rounded-full bg-[#00E5FF]/20 text-[#00E5FF] font-mono font-bold text-xs 2xl:text-sm flex items-center justify-center border border-[#00E5FF]/40 flex-shrink-0">
                1
              </span>
              <h3 className="text-xs sm:text-sm 2xl:text-base font-bold uppercase text-white font-heading">
                Ausência de Caráter Defensivo na Alta
              </h3>
            </div>
            <p className="text-xs 2xl:text-sm text-[#8A99AD] leading-relaxed">
              O salto vertical para US$ 135,00 não refletiu um fluxo de capital defensivo ou fuga para ativos seguros. O rali resultou da reprecificação acelerada das expectativas em torno da divisão de energia e do anúncio do spin-off da <strong className="text-white">CPI</strong>, combinados à alavancagem operacional histórica do Q4 FY2026.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-[#1E293B] text-[10px] 2xl:text-xs font-mono text-[#00E5FF]">
            Múltiplos esticados (P/E de 12,5x para 58,0x)
          </div>
        </div>

        {/* Conclusão 2: Margem de Segurança Reduzida */}
        <div className="p-4 sm:p-5 2xl:p-7 rounded-xl bg-[#0A0E17] border border-[#1E293B] flex flex-col justify-between group hover:border-[#FFB300]/40 transition-colors">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-6 h-6 2xl:w-7 2xl:h-7 rounded-full bg-[#FFB300]/20 text-[#FFB300] font-mono font-bold text-xs 2xl:text-sm flex items-center justify-center border border-[#FFB300]/40 flex-shrink-0">
                2
              </span>
              <h3 className="text-xs sm:text-sm 2xl:text-base font-bold uppercase text-white font-heading">
                Margem de Segurança Reduzida
              </h3>
            </div>
            <p className="text-xs 2xl:text-sm text-[#8A99AD] leading-relaxed">
              Sob a ótica clássica de Graham & Dodd, a ação eliminou sua margem de segurança no patamar de US$ 132–135. A margem líquida estrutural de <strong className="text-white">~3,2% a 3,4%</strong> e o CapEx massivo projetado de <strong className="text-white">US$ 1,5B</strong> em FY2027 deixam a empresa vulnerável caso haja qualquer atraso nas entregas dos hiperescaladores.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-[#1E293B] text-[10px] 2xl:text-xs font-mono text-[#FFB300]">
            Sensibilidade elevada a correções de curto prazo
          </div>
        </div>

        {/* Conclusão 3: Cenário para 5 Anos (2031) */}
        <div className="p-4 sm:p-5 2xl:p-7 rounded-xl bg-[#0A0E17] border border-[#1E293B] flex flex-col justify-between group hover:border-[#00E5FF]/40 transition-colors">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-6 h-6 2xl:w-7 2xl:h-7 rounded-full bg-[#00E5FF]/20 text-[#00E5FF] font-mono font-bold text-xs 2xl:text-sm flex items-center justify-center border border-[#00E5FF]/40 flex-shrink-0">
                3
              </span>
              <h3 className="text-xs sm:text-sm 2xl:text-base font-bold uppercase text-white font-heading">
                Cenário para 5 Anos (2031)
              </h3>
            </div>
            <p className="text-xs 2xl:text-sm text-[#8A99AD] leading-relaxed">
              A longo prazo, a separação criará duas entidades sólidas: a <strong className="text-[#00E5FF]">SpinCo</strong> como líder global em refrigeração JetCool e montagem de supercomputadores IA, e a <strong className="text-white">RemainCo</strong> gerando caixa estável. A assimetria favorável para novas entradas ressurgirá após a digestão de múltiplos do ciclo de 2027/28.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-[#1E293B] text-[10px] 2xl:text-xs font-mono text-[#00E5FF]">
            Geração consolidada de valor pós-maturação
          </div>
        </div>
      </div>
    </div>
  );
}
