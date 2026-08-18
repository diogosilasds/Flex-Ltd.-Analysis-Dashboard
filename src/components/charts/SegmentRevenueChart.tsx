import React from 'react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid 
} from 'recharts';
import { Layers } from 'lucide-react';
import { SEGMENT_REVENUE_CHART } from '../../data/chartSeries';

interface SegmentRevenueChartProps {
  onSelectSource: (sourceId: number) => void;
}

export function SegmentRevenueChart({ onSelectSource }: SegmentRevenueChartProps) {
  return (
    <div className="bg-[#111827] border border-[#1E293B] rounded-2xl p-4 sm:p-6 2xl:p-8 shadow-2xl flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <span className="text-[10px] 2xl:text-xs font-mono uppercase px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-semibold">
              Mix de Receita Estrutural
            </span>
            <h3 className="text-sm sm:text-base 2xl:text-lg font-bold text-white uppercase tracking-wider font-heading mt-1.5 flex items-center gap-2">
              <Layers size={16} className="text-cyan-400" />
              Composição por Segmento: 2026 vs. 2028 (Proj.)
            </h3>
          </div>
          <div className="text-right font-mono flex-shrink-0">
            <span className="text-xs sm:text-sm 2xl:text-base font-bold text-cyan-300 block">CPI: 32% → 52%</span>
            <span className="text-[10px] 2xl:text-xs text-[#8A99AD]">Expansão de Mix</span>
          </div>
        </div>

        <p className="text-xs 2xl:text-sm text-[#8A99AD] mb-4">
          A unidade Cloud & Power Infrastructure (CPI) cresce para representar mais da metade das operações totais.
        </p>

        {/* Chart Container */}
        <div className="h-64 sm:h-72 2xl:h-96 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SEGMENT_REVENUE_CHART} layout="vertical" margin={{ top: 10, right: 20, left: 40, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" horizontal={false} />
              <XAxis type="number" stroke="#8A99AD" fontSize={10} domain={[0, 60]} tickFormatter={(v) => `${v}%`} />
              <YAxis type="category" dataKey="name" stroke="#8A99AD" fontSize={9} width={100} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0A0E17', borderColor: '#1E293B', borderRadius: '8px', fontSize: '11px', color: '#F4F6F8' }}
                formatter={(value: any, name: string) => [`${value}% da Receita`, name]}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Bar dataKey="share2026" name="Mix FY2026 Atual" fill="#3B82F6" radius={[0, 4, 4, 0]} />
              <Bar dataKey="share2028Proj" name="Mix FY2028 Projetado" fill="#00E5FF" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="pt-3 mt-3 border-t border-[#1E293B] flex items-center justify-between text-[11px] font-mono text-[#8A99AD]">
        <span>Fontes: [10, 11, 12]</span>
        <button
          onClick={() => onSelectSource(10)}
          className="text-cyan-400 hover:underline cursor-pointer"
        >
          Ver Press Release Spin-off →
        </button>
      </div>
    </div>
  );
}
