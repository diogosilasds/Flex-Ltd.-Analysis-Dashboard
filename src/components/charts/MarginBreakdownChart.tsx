import React from 'react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid 
} from 'recharts';
import { DollarSign } from 'lucide-react';
import { CAPEX_FCF_CHART } from '../../data/chartSeries';

interface MarginBreakdownChartProps {
  onSelectSource: (sourceId: number) => void;
}

export function MarginBreakdownChart({ onSelectSource }: MarginBreakdownChartProps) {
  return (
    <div className="bg-[#111827] border border-[#1E293B] rounded-2xl p-4 sm:p-6 2xl:p-8 shadow-2xl flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <span className="text-[10px] 2xl:text-xs font-mono uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold">
              Alocação de Capital (2024–2029)
            </span>
            <h3 className="text-sm sm:text-base 2xl:text-lg font-bold text-white uppercase tracking-wider font-heading mt-1.5 flex items-center gap-2">
              <DollarSign size={16} className="text-emerald-400" />
              CapEx vs. Recompras & FCF Projetado
            </h3>
          </div>
          <div className="text-right font-mono flex-shrink-0">
            <span className="text-xs sm:text-sm 2xl:text-base font-bold text-amber-400 block">CapEx $1,5B</span>
            <span className="text-[10px] 2xl:text-xs text-[#8A99AD]">FY27 SpinCo Proj.</span>
          </div>
        </div>

        <p className="text-xs 2xl:text-sm text-[#8A99AD] mb-4">
          O salto do CapEx para US$ 1,5B no FY27 pressionará temporariamente o FCF, reduzindo recompras de ações.
        </p>

        {/* Chart Container */}
        <div className="h-64 sm:h-72 2xl:h-96 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={CAPEX_FCF_CHART} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="year" stroke="#8A99AD" fontSize={10} tickLine={false} />
              <YAxis stroke="#8A99AD" fontSize={10} tickFormatter={(v) => `$${v}M`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0A0E17', borderColor: '#1E293B', borderRadius: '8px', fontSize: '11px', color: '#F4F6F8' }}
                formatter={(value: any, name: string) => [`US$ ${value}M`, name]}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Bar dataKey="capex" name="CapEx (Investimento)" fill="#FFB300" radius={[4, 4, 0, 0]} />
              <Bar dataKey="buybacks" name="Recompra de Ações" fill="#00E5FF" radius={[4, 4, 0, 0]} />
              <Line type="monotone" dataKey="fcf" name="Fluxo de Caixa Livre (FCF)" stroke="#10B981" strokeWidth={2.5} dot={{ r: 3 }} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="pt-3 mt-3 border-t border-[#1E293B] flex items-center justify-between text-[11px] font-mono text-[#8A99AD]">
        <span>Fontes: [5, 9, 10, 11]</span>
        <button
          onClick={() => onSelectSource(9)}
          className="text-emerald-400 hover:underline cursor-pointer"
        >
          Ver Detalhes do FCF →
        </button>
      </div>
    </div>
  );
}
