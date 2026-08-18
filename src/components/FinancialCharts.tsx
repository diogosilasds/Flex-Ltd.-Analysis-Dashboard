import React, { useState } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Area,
  ComposedChart,
  Cell,
  Legend
} from 'recharts';
import { 
  STOCK_PRICE_CHART, 
  SPINOFF_STRUCTURE,
  DUAL_PERSPECTIVE_DATA 
} from '../data/flexData';
import { 
  TrendingUp, 
  Layers, 
  Cpu, 
  Factory, 
  ArrowRight, 
  Sparkles,
  Info,
  SplitSquareHorizontal,
  Activity,
  AlertTriangle
} from 'lucide-react';

interface FinancialChartsProps {
  onSelectSource: (sourceId: number) => void;
}

export function FinancialCharts({ onSelectSource }: FinancialChartsProps) {
  const [selectedInflection, setSelectedInflection] = useState<string | null>(null);

  // Bar chart data contrasting historical net margin (~3.2%) with projected AI revenue growth (65%-75% FY27 and >80% FY28)
  const comparisonData = [
    {
      metric: "Margem Líq. Histórica",
      value: 3.2,
      display: "3,2% – 3,4%",
      category: "EMS Tradicional",
      type: "margin",
      description: "Margem consolidada sob modelo industrial clássico"
    },
    {
      metric: "Margem Oper. FY26",
      value: 6.7,
      display: "6,7%",
      category: "Ano Fiscal 2026",
      type: "margin",
      description: "Superação da meta corporativa de 6,0% no Q4"
    },
    {
      metric: "Cresc. IA (FY2027)",
      value: 70,
      display: "65% a 75%",
      category: "SpinCo (CPI)",
      type: "growth",
      description: "Projeção de alta da unidade Cloud and Power"
    },
    {
      metric: "Cresc. IA (FY2028)",
      value: 85,
      display: ">80%",
      category: "SpinCo (CPI)",
      type: "growth",
      description: "Escala massiva de refrigeração e supercomputadores"
    }
  ];

  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#F4F6F8] font-heading flex items-center gap-2">
            <Activity size={18} className="text-[#00E5FF]" />
            Módulo Visual de Gráficos e Estrutura Societária
          </h2>
          <p className="text-xs text-[#8A99AD]">
            Trajetória histórica da ação (2021–2026), pontos de inflexão do Spin-off e contraste de crescimento vs. margem líquida
          </p>
        </div>
        <span className="text-[11px] font-mono text-[#8A99AD] self-start sm:self-center">
          Projeções FY2026–FY2028
        </span>
      </div>

      {/* Grid de 2 Colunas Verticais */}
      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-2 gap-5 sm:gap-6 2xl:gap-8">
        
        {/* =========================================================
            COLUNA DA ESQUERDA: Gráfico de Linha - Trajetória da Ação (2021-2026)
           ========================================================= */}
        <div className="bg-[#111827] border border-[#1E293B] rounded-xl 2xl:rounded-2xl p-4 sm:p-6 2xl:p-8 flex flex-col justify-between shadow-lg">
          <div>
            {/* Header */}
            <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2.5 mb-4 pb-3 border-b border-[#1E293B]">
              <div>
                <span className="text-[10px] 2xl:text-xs font-mono uppercase px-2 py-0.5 rounded bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30 font-semibold">
                  NASDAQ: FLEX (2021–2026)
                </span>
                <h3 className="text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-wider text-white font-heading mt-1.5">
                  Trajetória da Ação & Salto Vertical de Maio de 2026
                </h3>
              </div>
              <button
                onClick={() => onSelectSource(1)}
                className="text-[10px] 2xl:text-xs font-mono text-[#8A99AD] hover:text-[#00E5FF] bg-[#0A0E17] px-2.5 py-1 2xl:px-3 2xl:py-1.5 rounded border border-[#1E293B] cursor-pointer min-h-[30px] flex items-center"
              >
                Fontes [1, 2, 4]
              </button>
            </div>

            {/* Inflection Points Highlights Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 2xl:gap-3 mb-4">
              <div 
                onClick={() => setSelectedInflection('spinoff')}
                className={`p-2.5 2xl:p-3.5 rounded-lg border transition-all cursor-pointer ${
                  selectedInflection === 'spinoff' 
                    ? 'bg-[#00E5FF]/15 border-[#00E5FF] shadow-sm' 
                    : 'bg-[#0A0E17] border-[#1E293B] hover:border-[#00E5FF]/40'
                }`}
              >
                <div className="text-[10px] 2xl:text-xs font-mono uppercase text-[#00E5FF] font-bold">05/Mai/2026</div>
                <div className="text-xs 2xl:text-sm font-bold text-white mt-0.5">Spin-off CPI</div>
                <div className="text-[10px] 2xl:text-xs text-[#8A99AD] mt-0.5">Cisão isenta de impostos</div>
              </div>

              <div 
                onClick={() => setSelectedInflection('cerebras')}
                className={`p-2.5 2xl:p-3.5 rounded-lg border transition-all cursor-pointer ${
                  selectedInflection === 'cerebras' 
                    ? 'bg-[#00E5FF]/15 border-[#00E5FF] shadow-sm' 
                    : 'bg-[#0A0E17] border-[#1E293B] hover:border-[#00E5FF]/40'
                }`}
              >
                <div className="text-[10px] 2xl:text-xs font-mono uppercase text-[#00E5FF] font-bold">Jul/2026</div>
                <div className="text-xs 2xl:text-sm font-bold text-white mt-0.5">Cerebras CS-3</div>
                <div className="text-[10px] 2xl:text-xs text-[#8A99AD] mt-0.5">Supercomputador Milpitas</div>
              </div>

              <div 
                onClick={() => setSelectedInflection('margin')}
                className={`p-2.5 2xl:p-3.5 rounded-lg border transition-all cursor-pointer ${
                  selectedInflection === 'margin' 
                    ? 'bg-[#00E5FF]/15 border-[#00E5FF] shadow-sm' 
                    : 'bg-[#0A0E17] border-[#1E293B] hover:border-[#00E5FF]/40'
                }`}
              >
                <div className="text-[10px] 2xl:text-xs font-mono uppercase text-[#00E5FF] font-bold">Q4 FY2026</div>
                <div className="text-xs 2xl:text-sm font-bold text-white mt-0.5">Margem de 6,7%</div>
                <div className="text-[10px] 2xl:text-xs text-[#8A99AD] mt-0.5">Meta 1 ano antecipada</div>
              </div>
            </div>

            {/* Interactive Chart Container */}
            <div className="h-64 sm:h-72 lg:h-80 2xl:h-96 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={STOCK_PRICE_CHART} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="cyanGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#00E5FF" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                  <XAxis 
                    dataKey="period" 
                    stroke="#8A99AD" 
                    fontSize={10} 
                    tickLine={false}
                    axisLine={false}
                    fontFamily="monospace"
                  />
                  <YAxis 
                    yAxisId="left"
                    stroke="#8A99AD" 
                    fontSize={10} 
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(val) => `$${val}`}
                    fontFamily="monospace"
                    domain={[0, 150]}
                  />
                  <YAxis 
                    yAxisId="right"
                    orientation="right"
                    stroke="#FFB300" 
                    fontSize={10} 
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(val) => `${val}x`}
                    fontFamily="monospace"
                    domain={[0, 70]}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0A0E17', 
                      borderColor: '#00E5FF', 
                      borderRadius: '8px', 
                      color: '#F4F6F8',
                      boxShadow: '0 10px 25px -5px rgba(0, 229, 255, 0.2)'
                    }}
                    itemStyle={{ fontSize: '11px', fontFamily: 'monospace' }}
                    formatter={(value: any, name: any) => [
                      name === 'Preço da Ação' ? `US$ ${Number(value).toFixed(2)}` : `${value}x P/E`,
                      name
                    ]}
                    labelFormatter={(label, payload) => {
                      const item = payload[0]?.payload;
                      return (
                        <div className="pb-1 mb-1 border-b border-[#1E293B]">
                          <span className="font-bold text-white font-mono">{label}</span>
                          {item?.event && (
                            <div className="text-[11px] text-[#00E5FF] font-sans mt-0.5 font-semibold">
                              {item.event}
                            </div>
                          )}
                          {item?.highlight && (
                            <div className="text-[10px] text-[#FFB300] font-mono">
                              {item.highlight}
                            </div>
                          )}
                        </div>
                      );
                    }}
                  />
                  <Legend 
                    verticalAlign="top" 
                    height={28}
                    formatter={(val) => (
                      <span className="text-[11px] 2xl:text-xs font-mono uppercase text-[#8A99AD] mr-3">
                        {val}
                      </span>
                    )}
                  />
                  {/* Area Cyan Neon for vertical surge */}
                  <Area 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="price" 
                    name="Preço da Ação" 
                    fill="url(#cyanGradient)" 
                    stroke="#00E5FF" 
                    strokeWidth={3}
                    dot={(props: any) => {
                      const { cx, cy, payload } = props;
                      if (payload.isInflection) {
                        return (
                          <circle 
                            key={payload.period}
                            cx={cx} 
                            cy={cy} 
                            r={5} 
                            fill="#00E5FF" 
                            stroke="#0A0E17" 
                            strokeWidth={2}
                          />
                        );
                      }
                      return <circle key={payload.period} cx={cx} cy={cy} r={2} fill="#8A99AD" />;
                    }}
                  />
                  {/* Multiple P/E expansion line */}
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="pe" 
                    name="Múltiplo P/E" 
                    stroke="#FFB300" 
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    dot={{ r: 2, fill: '#FFB300' }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bottom Inflection Explanations */}
          <div className="mt-4 pt-3 border-t border-[#1E293B] flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs 2xl:text-sm font-mono text-[#8A99AD] gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00E5FF] animate-pulse"></span>
              <span className="text-[#F4F6F8]">Salto de ~US$ 50 para US$ 135 (+154% em 12M)</span>
            </div>
            <span className="text-[#FFB300] font-semibold">
              Múltiplo P/E expandiu de 12,5x para 58,0x
            </span>
          </div>
        </div>


        {/* =========================================================
            COLUNA DA DIREITA: Gráfico Integrado de Estrutura Societária e Margens
           ========================================================= */}
        <div className="bg-[#111827] border border-[#1E293B] rounded-xl 2xl:rounded-2xl p-4 sm:p-6 2xl:p-8 flex flex-col justify-between shadow-lg">
          <div>
            {/* Header */}
            <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2.5 mb-4 pb-3 border-b border-[#1E293B]">
              <div>
                <span className="text-[10px] 2xl:text-xs font-mono uppercase px-2 py-0.5 rounded bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30 font-semibold">
                  Divisão Societária (Q1 2027)
                </span>
                <h3 className="text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-wider text-white font-heading mt-1.5">
                  Diagrama de Fluxo (SpinCo vs RemainCo) & Dinâmica de Margens
                </h3>
              </div>
              <button
                onClick={() => onSelectSource(10)}
                className="text-[10px] 2xl:text-xs font-mono text-[#8A99AD] hover:text-[#00E5FF] bg-[#0A0E17] px-2.5 py-1 2xl:px-3 2xl:py-1.5 rounded border border-[#1E293B] cursor-pointer min-h-[30px] flex items-center"
              >
                Fontes [10, 11]
              </button>
            </div>

            {/* Flowchart Diagram (Clean institutional visual) */}
            <div className="bg-[#0A0E17] border border-[#1E293B] rounded-xl p-3 sm:p-4 mb-4 sm:mb-5">
              {/* Parent Block */}
              <div className="bg-[#111827] border border-[#1E293B] rounded-lg p-2.5 sm:p-3 text-center max-w-sm mx-auto shadow-sm">
                <span className="text-[10px] 2xl:text-xs font-mono uppercase text-[#8A99AD]">Ponto de Partida Consolidado</span>
                <h4 className="text-xs 2xl:text-sm font-bold uppercase font-heading text-white mt-0.5">
                  FLEX LTD. (FY2026 - US$ 27,9B)
                </h4>
                <div className="flex items-center justify-center gap-2.5 sm:gap-3 text-[10px] sm:text-[11px] 2xl:text-xs font-mono mt-1 text-[#8A99AD]">
                  <span>Margem Oper.: <strong className="text-[#00E5FF]">6,7%</strong></span>
                  <span>•</span>
                  <span>Margem Líq.: <strong className="text-[#FFB300]">~3,2%</strong></span>
                </div>
              </div>

              {/* Connecting arrow down */}
              <div className="flex flex-col items-center my-2">
                <div className="w-px h-3 bg-[#1E293B]"></div>
                <div className="px-2 py-0.5 bg-[#111827] text-[9px] sm:text-[10px] 2xl:text-xs font-mono uppercase text-[#00E5FF] rounded border border-[#1E293B] text-center">
                  Spin-Off Isento de Impostos (Section 355) • Q1 2027
                </div>
                <div className="w-px h-3 bg-[#1E293B]"></div>
              </div>

              {/* Two target entities */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* SpinCo */}
                <div className="p-3 bg-[#111827] rounded-lg border-2 border-[#00E5FF]/60 relative overflow-hidden">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-[10px] 2xl:text-xs font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-[#00E5FF]/20 text-[#00E5FF]">
                      SpinCo (IA & Power)
                    </span>
                    <Cpu size={14} className="text-[#00E5FF] flex-shrink-0" />
                  </div>
                  <div className="text-xs 2xl:text-sm font-bold text-white font-heading">
                    Revathi Advaithi (CEO)
                  </div>
                  <p className="text-[11px] 2xl:text-xs text-[#8A99AD] mt-1 leading-snug">
                    Data centers, refrigeração líquida JetCool, racks de alta voltagem, Cerebras CS-3 e Google.
                  </p>
                  <div className="mt-2 pt-1.5 border-t border-[#1E293B] text-[10px] 2xl:text-xs font-mono text-[#00E5FF] font-semibold flex justify-between flex-wrap gap-1">
                    <span>Crescimento:</span>
                    <span>65%–75% (FY27) / &gt;80% (FY28)</span>
                  </div>
                </div>

                {/* RemainCo */}
                <div className="p-3 bg-[#111827] rounded-lg border border-[#1E293B] relative overflow-hidden">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-[10px] 2xl:text-xs font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-[#1E293B] text-[#8A99AD]">
                      RemainCo (Tradicional)
                    </span>
                    <Factory size={14} className="text-[#8A99AD] flex-shrink-0" />
                  </div>
                  <div className="text-xs 2xl:text-sm font-bold text-white font-heading">
                    Michael Hartung (CEO)
                  </div>
                  <p className="text-[11px] 2xl:text-xs text-[#8A99AD] mt-1 leading-snug">
                    Saúde, eletrônica automotiva e automação industrial. Gerador sólido e previsível de caixa.
                  </p>
                  <div className="mt-2 pt-1.5 border-t border-[#1E293B] text-[10px] 2xl:text-xs font-mono text-[#8A99AD] font-semibold flex justify-between flex-wrap gap-1">
                    <span>Crescimento:</span>
                    <span>4%–7% a.a. (Cash Cow)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparative Bar Chart below diagram */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-heading font-bold text-white uppercase text-[10px] sm:text-[11px] 2xl:text-xs">
                  Contraste: Margens Históricas vs. Crescimento de Receita em IA
                </span>
                <span className="font-mono text-[10px] 2xl:text-xs text-[#8A99AD]">% comparativa</span>
              </div>

              <div className="h-44 sm:h-52 2xl:h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                    <XAxis 
                      dataKey="metric" 
                      stroke="#8A99AD" 
                      fontSize={10} 
                      tickLine={false}
                      axisLine={false}
                      fontFamily="monospace"
                    />
                    <YAxis 
                      stroke="#8A99AD" 
                      fontSize={10} 
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(val) => `${val}%`}
                      fontFamily="monospace"
                      domain={[0, 100]}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0A0E17', borderColor: '#1E293B', borderRadius: '8px', color: '#F4F6F8' }}
                      itemStyle={{ fontSize: '11px', fontFamily: 'monospace' }}
                      formatter={(val: any, name: any, props: any) => [
                        `${props.payload.display} (${props.payload.category})`,
                        props.payload.description
                      ]}
                    />
                    <Bar dataKey="value" name="Taxa / Percentual" radius={[4, 4, 0, 0]}>
                      {comparisonData.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={entry.type === 'growth' ? '#00E5FF' : index === 0 ? '#FFB300' : '#8A99AD'} 
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Bottom Summary */}
          <div className="mt-4 pt-3 border-t border-[#1E293B] flex items-center justify-between text-xs 2xl:text-sm font-mono text-[#8A99AD]">
            <span>Margem Líquida (~3,2%) vs. Expansão IA (&gt;80%)</span>
            <span className="text-[#00E5FF]">Assimetria de Hipercrescimento</span>
          </div>
        </div>

      </div>
    </section>
  );
}
