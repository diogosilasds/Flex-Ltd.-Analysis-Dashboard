import React from 'react';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Line, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid 
} from 'recharts';
import { TrendingUp } from 'lucide-react';
import { STOCK_PRICE_CHART } from '../../data/chartSeries';

interface StockPriceChartProps {
  onSelectSource: (sourceId: number) => void;
}

export function StockPriceChart({ onSelectSource }: StockPriceChartProps) {
  return (
    <div className="bg-[#111827] border border-[#1E293B] rounded-2xl p-4 sm:p-6 2xl:p-8 shadow-2xl flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <span className="text-[10px] 2xl:text-xs font-mono uppercase px-2.5 py-0.5 rounded-full bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30 font-semibold">
              Série Temporal (2021–2026)
            </span>
            <h3 className="text-sm sm:text-base 2xl:text-lg font-bold text-white uppercase tracking-wider font-heading mt-1.5 flex items-center gap-2">
              <TrendingUp size={16} className="text-[#00E5FF]" />
              Trajetória da Ação vs. Múltiplo P/E
            </h3>
          </div>
          <div className="text-right font-mono flex-shrink-0">
            <span className="text-xs sm:text-sm 2xl:text-base font-bold text-[#00E5FF] block">US$ 135,00</span>
            <span className="text-[10px] 2xl:text-xs text-[#8A99AD]">P/E 58,0x</span>
          </div>
        </div>

        <p className="text-xs 2xl:text-sm text-[#8A99AD] mb-4">
          Demonstração do salto a partir de maio/26: expansão de múltiplos decorrente do anúncio do spin-off da CPI.
        </p>

        {/* Chart Container */}
        <div className="h-64 sm:h-72 2xl:h-96 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={STOCK_PRICE_CHART} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#00E5FF" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="period" stroke="#8A99AD" fontSize={10} tickLine={false} />
              <YAxis yAxisId="left" stroke="#00E5FF" fontSize={10} domain={[0, 150]} tickFormatter={(v) => `$${v}`} />
              <YAxis yAxisId="right" orientation="right" stroke="#FFB300" fontSize={10} domain={[0, 70]} tickFormatter={(v) => `${v}x`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0A0E17', borderColor: '#1E293B', borderRadius: '8px', fontSize: '11px', color: '#F4F6F8' }}
                formatter={(value: any, name: string) => [
                  name === 'Preço da Ação (USD)' ? `US$ ${Number(value).toFixed(2)}` : `${value}x`,
                  name
                ]}
                labelFormatter={(label, payload) => {
                  const item = payload[0]?.payload;
                  return `${label} — ${item?.event || ''}`;
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Area yAxisId="left" type="monotone" dataKey="price" name="Preço da Ação (USD)" stroke="#00E5FF" fillOpacity={1} fill="url(#colorPrice)" strokeWidth={2.5} />
              <Line yAxisId="right" type="monotone" dataKey="pe" name="Múltiplo P/E" stroke="#FFB300" strokeWidth={2} dot={{ r: 3, fill: '#FFB300' }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="pt-3 mt-3 border-t border-[#1E293B] flex items-center justify-between text-[11px] font-mono text-[#8A99AD]">
        <span>Fontes: [1, 2, 3, 4]</span>
        <button
          onClick={() => onSelectSource(1)}
          className="text-[#00E5FF] hover:underline cursor-pointer"
        >
          Ver Detalhes do Histórico →
        </button>
      </div>
    </div>
  );
}
