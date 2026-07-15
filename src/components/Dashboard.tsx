import React from 'react';
import { 
  TrendingUp, 
  AlertTriangle, 
  Briefcase, 
  Cpu, 
  Factory, 
  SplitSquareHorizontal, 
  DollarSign, 
  Activity,
  LineChart as LineChartIcon
} from 'lucide-react';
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
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { cn } from '../lib/utils';

// --- MOCK DATA ---
const stockData = [
  { month: 'Jul 2025', price: 52 },
  { month: 'Oct 2025', price: 68 },
  { month: 'Jan 2026', price: 92 },
  { month: 'Apr 2026', price: 118 },
  { month: 'Jul 2026', price: 132.24 },
];

const aiAdoptionData = [
  { name: 'Em Produção', value: 5, fill: '#4ade80' },
  { name: 'Testes/PoC (Não Produtivo)', value: 95, fill: '#ef4444' },
];

function KPICard({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  trend, 
  alert 
}: { 
  title: string; 
  value: string; 
  subtitle: string; 
  icon: React.ElementType; 
  trend?: 'up' | 'down' | 'neutral'; 
  alert?: boolean;
}) {
  return (
    <div className={cn(
      "p-5 border-none flex flex-col justify-between relative overflow-hidden",
      alert ? "bg-[#0A0A0A]" : "bg-[#0A0A0A]"
    )}>
      {/* Background glow for alert cards */}
      {alert && <div className="absolute -top-10 -right-10 w-24 h-24 bg-red-500/10 blur-2xl rounded-full pointer-events-none" />}
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#888]">{title}</h3>
        <div className={cn(
          "p-2 rounded-sm border",
          alert ? "bg-red-500/10 text-red-500 border-red-500/30" : "bg-[#111] text-[#4ade80] border-[#262626]"
        )}>
          <Icon size={16} />
        </div>
      </div>
      <div className="relative z-10">
        <p className="text-2xl font-mono text-white tracking-tight">{value}</p>
        <div className="flex items-center mt-2 space-x-2">
          {trend === 'up' && <TrendingUp size={14} className="text-[#4ade80]" />}
          {trend === 'down' && <TrendingUp size={14} className="text-red-500 transform rotate-180" />}
          <p className={cn(
            "text-[10px] uppercase font-mono tracking-wider",
            alert ? "text-red-400/80" : "text-[#555]"
          )}>{subtitle}</p>
        </div>
      </div>
    </div>
  );
}

export function Dashboard() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#E4E4E4] font-sans flex flex-col overflow-auto selection:bg-[#4ade80]/30">
      
      {/* Header */}
      <header className="border-b border-[#262626] bg-[#0A0A0A] px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <div className="text-xl font-black tracking-tighter text-white">FLEX <span className="text-[#4ade80]">LTD.</span></div>
          <div className="hidden md:block h-4 w-[1px] bg-[#262626]"></div>
          <div>
            <h1 className="text-[11px] font-mono text-[#888] tracking-widest uppercase">Painel de Análise Estratégica & Fundamentalista (2026–2031)</h1>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <div className="text-right hidden md:block">
            <p className="text-[10px] text-[#888] uppercase tracking-wider mb-1">DATA BASE: JULHO 2026</p>
            <p className="text-[10px] font-mono text-white flex items-center justify-end gap-2">
              <Activity size={12} className="text-[#4ade80]" />
              Sistemas Sincronizados
            </p>
          </div>
          <div className="px-4 py-1 border border-[#262626] rounded-sm text-[10px] bg-[#111] text-[#888] tracking-widest font-mono">
            LIVE DATA
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto w-full px-4 md:px-8 space-y-6 pb-12 mt-6">
        
        {/* KPI Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#262626] border border-[#262626]">
          <KPICard 
            title="Preço da Ação (Jul 2026)" 
            value="$132.24" 
            subtitle="+154% em 12 meses" 
            icon={LineChartIcon}
            trend="up"
          />
          <KPICard 
            title="Múltiplo (Forward P/E)" 
            value="~30x" 
            subtitle="Sem Margem de Segurança" 
            icon={AlertTriangle}
            alert
          />
          <KPICard 
            title="Receita Ano Fiscal (2026)" 
            value="$27.9B" 
            subtitle="Encerrado em Março 2026" 
            icon={DollarSign}
          />
          <KPICard 
            title="Margem Operacional Adj." 
            value="6.7%" 
            subtitle="Meta atingida 1 ano antes" 
            icon={Activity}
            trend="up"
          />
        </section>

        {/* Dual Perspective Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-[#262626] border border-[#262626]">
          
          {/* Investor View (Value) - Match design left panel */}
          <section className="col-span-1 lg:col-span-5 bg-[#0A0A0A] p-8 flex flex-col">
            <header className="flex items-center gap-3 mb-8">
              <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]"></div>
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-[#888]">A Lente de Graham & Dodd</h2>
                <p className="text-[10px] text-[#555] font-mono mt-1">Mellody Hobson</p>
              </div>
            </header>

            <div className="mb-8">
              <h3 className="text-2xl font-light text-white leading-tight mb-4 italic">"O salto em 2026 é o reflexo da bolha, não sua solução."</h3>
              <p className="text-sm text-[#888] leading-relaxed">
                A especulação atual ignora a <span className="text-white italic">Margem de Segurança</span>. Negociando a 30x Forward P/E, a Flex está precificada para a perfeição absoluta em um mercado impulsionado por "máquinas de votação" em vez de pesadores de valor.
              </p>
            </div>

            <div className="flex-1 space-y-6">
              <div>
                <h4 className="text-[11px] font-bold text-white mb-1 uppercase tracking-widest flex items-center gap-2">
                  <Activity size={14} className="text-red-500" />
                  Risco Sistêmico (Tokenmaxxing)
                </h4>
                <p className="text-xs text-[#555] leading-relaxed">
                  Analogia ao colapso PontoCom. Provedores de hardware sofrem quando o software falha em justificar lucros reais.
                </p>
              </div>

              <div>
                <h4 className="text-[11px] font-bold text-white mb-1 uppercase tracking-widest flex items-center gap-2">
                  <AlertTriangle size={14} className="text-red-500" />
                  Longo Prazo (2027–2031)
                </h4>
                <p className="text-xs text-[#555] leading-relaxed">
                  Possível excesso de capacidade produtiva (SpinCo) acionará a "Reversão à Média". RemainCo será a âncora real de valor.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#262626] space-y-4">
              <div className="p-4 border border-[#262626] bg-[#050505]">
                <div className="text-[10px] text-[#555] uppercase mb-2 font-bold tracking-wider">Métrica de Risco: Reversão à Média</div>
                <div className="h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                  <div className="h-full bg-red-500 w-[85%]"></div>
                </div>
                <div className="flex justify-between mt-2 font-mono text-[10px]">
                  <span className="text-[#888]">EXPOSIÇÃO CRÍTICA</span>
                  <span className="text-red-500">85% SKEW</span>
                </div>
              </div>
            </div>
          </section>

          {/* Operator View (Growth) - Match design right panel */}
          <section className="col-span-1 lg:col-span-7 bg-[#050505] p-8 flex flex-col relative">
            <div className="absolute top-0 right-0 p-8 hidden md:block">
              <div className="w-24 h-24 opacity-10 border border-[#4ade80] rounded-full flex items-center justify-center">
                <div className="w-16 h-16 border border-[#4ade80] rounded-full animate-pulse"></div>
              </div>
            </div>

            <header className="flex items-center gap-3 mb-8">
              <div className="w-2 h-2 rounded-full bg-[#4ade80] shadow-[0_0_10px_rgba(74,222,128,0.5)]"></div>
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-[#888]">Visão Estratégica Operacional</h2>
                <p className="text-[10px] text-[#555] font-mono mt-1">Revathi Advaithi (CEO)</p>
              </div>
            </header>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 relative z-10">
              <div>
                <h3 className="text-lg font-bold text-white mb-2 underline decoration-[#4ade80] underline-offset-8 decoration-2 flex items-center gap-2">
                  <SplitSquareHorizontal size={16} className="text-[#4ade80]" />
                  Spin-Off (1T 2027)
                </h3>
                <p className="text-xs text-[#888] leading-relaxed mt-4">
                  Conclusão prevista 1T 2027. <em className="text-white italic">Pure-play</em> para infraestrutura física de IA, resfriamento e energia (SpinCo). RemainCo foca em saúde e automação.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white mb-2 underline decoration-[#4ade80] underline-offset-8 decoration-2 flex items-center gap-2">
                  <Cpu size={16} className="text-[#4ade80]" />
                  Expansão IA
                </h3>
                <p className="text-xs text-[#888] leading-relaxed mt-4">
                  Parceria Cerebras Systems (Jul 2026): aumento de <strong className="text-white font-medium">7x na capacidade de produção</strong> (CS-3). Contratos plurianuais (Google).
                </p>
              </div>
            </div>

            <div className="flex-1 border border-[#262626] rounded-sm p-6 bg-[#080808] flex flex-col relative z-10">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <div className="text-[10px] text-[#555] uppercase tracking-wider font-bold">Crescimento (Projeção RemainCo / SpinCo)</div>
                  <div className="text-2xl font-light text-white mt-1">$27.9B <span className="text-xs text-[#4ade80] font-mono tracking-widest ml-2">FY2026 ACTUAL</span></div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-[#555] uppercase font-mono">Eficiência Operacional</div>
                  <div className="text-xs text-[#4ade80] font-mono mt-1">OTIMIZADA (6.7%)</div>
                </div>
              </div>
              
              <div className="flex-1 flex items-end gap-2 mt-4 min-h-[120px]">
                <div className="flex-1 bg-[#1a1a1a] h-[25%] rounded-t-sm relative group">
                  <div className="absolute -top-6 left-0 text-[10px] text-[#444] font-mono">2024</div>
                </div>
                <div className="flex-1 bg-[#262626] h-[40%] rounded-t-sm relative">
                   <div className="absolute -top-6 left-0 text-[10px] text-[#444] font-mono">2025</div>
                </div>
                <div className="flex-1 bg-[#4ade80] h-[95%] rounded-t-sm shadow-[0_0_20px_rgba(74,222,128,0.15)] relative">
                  <div className="absolute -top-6 left-0 text-[10px] text-[#4ade80] font-mono font-bold">2026</div>
                </div>
                <div className="flex-1 border-t-2 border-dashed border-[#4ade80] h-[85%] relative opacity-70">
                  <div className="absolute -top-6 left-0 text-[10px] text-[#888] font-mono">2027 (SPIN)</div>
                </div>
                <div className="flex-1 border-t border-dashed border-[#262626] h-[75%] relative">
                   <div className="absolute -top-6 left-0 text-[10px] text-[#444] font-mono">2028</div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Charts Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-[#262626] border border-[#262626]">
          
          {/* Stock Chart */}
          <div className="col-span-1 lg:col-span-8 bg-[#080808] p-6 md:p-8">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#555] mb-6">Trajetória de Precificação FLEX (Euforia Especulativa)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stockData} margin={{ top: 5, right: 20, bottom: 5, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                  <XAxis 
                    dataKey="month" 
                    stroke="#555" 
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    fontFamily="monospace"
                  />
                  <YAxis 
                    stroke="#555" 
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `$${value}`}
                    fontFamily="monospace"
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111', borderColor: '#262626', borderRadius: '2px' }}
                    itemStyle={{ color: '#E4E4E4', fontFamily: 'monospace', fontSize: '12px' }}
                    labelStyle={{ color: '#888', fontSize: '10px', textTransform: 'uppercase' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="price" 
                    stroke="#4ade80" 
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#050505', strokeWidth: 2, stroke: '#4ade80' }}
                    activeDot={{ r: 5, fill: '#4ade80', stroke: '#050505' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Reality Check Chart */}
          <div className="col-span-1 lg:col-span-4 bg-[#0A0A0A] p-6 md:p-8">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#555] mb-6">Adoção Real de IA (2026)</h3>
            <div className="h-64 w-full flex flex-col">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={aiAdoptionData}
                    cx="50%"
                    cy="45%"
                    innerRadius={65}
                    outerRadius={85}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {aiAdoptionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111', borderColor: '#262626', borderRadius: '2px' }}
                    itemStyle={{ color: '#E4E4E4', fontFamily: 'monospace', fontSize: '12px' }}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    height={36} 
                    iconType="circle"
                    formatter={(value) => <span className="text-[#888] text-[10px] uppercase tracking-wider ml-1">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

        </section>
      </main>
      
      {/* Bottom Projection Banner */}
      <footer className="h-20 bg-[#0A0A0A] border-t border-[#262626] px-8 flex items-center justify-between mt-auto">
        <div className="flex gap-12">
          <div className="hidden md:block">
            <div className="text-[9px] text-[#555] uppercase tracking-widest mb-1">RemainCo (Diversificada)</div>
            <div className="text-xs text-white font-medium">Saúde, Auto, Industrial</div>
          </div>
          <div>
            <div className="text-[9px] text-[#555] uppercase tracking-widest mb-1">SpinCo (Pure AI)</div>
            <div className="text-xs text-[#4ade80] font-medium">Liquid Cooling & Power</div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
           <div className="text-right hidden sm:block">
             <div className="text-[9px] text-[#555] uppercase tracking-widest mb-1">Visão 2031</div>
             <div className="text-[10px] font-mono text-white">SECULAR DEMAND</div>
           </div>
           <div className="hidden sm:block w-px h-8 bg-[#262626]"></div>
           <button className="px-6 py-2 bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:bg-[#ccc] transition-colors rounded-sm cursor-pointer">
             Exportar
           </button>
        </div>
      </footer>
    </div>
  );
}

