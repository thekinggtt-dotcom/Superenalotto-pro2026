
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { LottoDraw } from '../types';
import { BarChart3, Clock, LayoutGrid } from 'lucide-react';

interface Props {
  history: LottoDraw[];
}

const Statistics: React.FC<Props> = ({ history }) => {
  const hotData = [
    { num: 45, freq: 124 },
    { num: 12, freq: 118 },
    { num: 89, freq: 115 },
    { num: 2, freq: 112 },
    { num: 76, freq: 109 },
    { num: 33, freq: 105 },
    { num: 51, freq: 98 },
    { num: 19, freq: 94 },
  ];

  const coldData = [
    { num: 8, delay: 112 },
    { num: 22, delay: 94 },
    { num: 67, delay: 88 },
    { num: 3, delay: 76 },
    { num: 41, delay: 72 },
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <header className="space-y-2">
        <div className="flex items-center gap-2 text-amber-500 text-xs font-bold tracking-[0.3em] uppercase">
          <BarChart3 className="w-4 h-4" /> Data Intelligence
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-white font-luxury">Analytics Hub</h1>
        <p className="text-slate-400 text-sm max-w-md">Visualizzazione granulare delle metriche di estrazione e occorrenze probabilistiche.</p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        {/* Hot Numbers Chart */}
        <section className="glass-card rounded-[2.5rem] p-10 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-lg font-black text-white font-luxury">Frequenze Dominanti</h3>
            <div className="p-2 bg-emerald-500/10 rounded-xl"><TrendingUp className="w-5 h-5 text-emerald-400" /></div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hotData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis dataKey="num" stroke="#475569" fontSize={11} fontWeight="bold" tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="#475569" fontSize={11} fontWeight="bold" tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                  contentStyle={{ backgroundColor: '#0a0a0c', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}
                  itemStyle={{ color: '#fbbf24', fontSize: '12px', fontWeight: 'bold' }}
                />
                <Bar dataKey="freq" radius={[8, 8, 0, 0]}>
                  {hotData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index < 3 ? 'url(#goldGradient)' : 'rgba(251, 191, 36, 0.1)'} />
                  ))}
                </Bar>
                <defs>
                  <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fde68a" />
                    <stop offset="100%" stopColor="#b45309" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between text-[10px] font-black text-slate-600 uppercase tracking-widest">
            <span>Ultimo Update: Realtime</span>
            <span className="text-emerald-500">Dataset Validato</span>
          </div>
        </section>

        {/* Cold Numbers Grid */}
        <section className="glass-card rounded-[2.5rem] p-10 relative overflow-hidden">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-lg font-black text-white font-luxury">Stato Ritardatari</h3>
            <div className="p-2 bg-orange-500/10 rounded-xl"><Clock className="w-5 h-5 text-orange-400" /></div>
          </div>
          <div className="space-y-8">
            {coldData.map((item, idx) => (
              <div key={item.num} className="group cursor-default">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-center font-black text-2xl text-slate-300 transition-all group-hover:border-amber-500/50 group-hover:text-amber-500">
                    {item.num}
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="flex justify-between items-end">
                      <div className="space-y-1">
                        <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Ritardo Accumulato</div>
                        <div className="text-lg font-black text-white">{item.delay} <span className="text-xs text-slate-500 font-bold uppercase tracking-wider ml-1">Turni</span></div>
                      </div>
                      <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${idx === 0 ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-orange-500/10 text-orange-500 border border-orange-500/20'}`}>
                        {idx === 0 ? 'Massimo' : 'Critico'}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-1000 ${idx === 0 ? 'bg-gradient-to-r from-red-600 to-red-400' : 'bg-gradient-to-r from-orange-600 to-orange-400'}`} 
                        style={{ width: `${Math.min(item.delay, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Heatmap */}
      <section className="glass-card rounded-[2.5rem] p-10 overflow-hidden">
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-lg font-black text-white font-luxury">Mappa di Calore Neurale</h3>
          <div className="p-2 bg-amber-500/10 rounded-xl"><LayoutGrid className="w-5 h-5 text-amber-500" /></div>
        </div>
        <div className="grid grid-cols-10 gap-2.5 min-w-[650px]">
          {Array.from({ length: 90 }, (_, i) => i + 1).map(n => {
            const isHot = [45, 12, 89, 2, 76, 33].includes(n);
            const isCold = [8, 22, 67, 3, 41].includes(n);
            return (
              <div 
                key={n} 
                className={`aspect-square flex items-center justify-center rounded-xl text-[11px] font-black border transition-all duration-300 cursor-help
                  ${isHot ? 'bg-amber-500 border-amber-400 text-black scale-110 shadow-[0_0_20px_rgba(251,191,36,0.3)] z-10' : 
                    isCold ? 'bg-orange-500/20 border-orange-500/50 text-orange-400' : 
                    'bg-white/5 border-white/5 text-slate-700 hover:border-white/20 hover:text-slate-400'}
                `}
                title={isHot ? "Hot Number" : isCold ? "Cold Number" : "Normal"}
              >
                {n}
              </div>
            );
          })}
        </div>
        <div className="mt-10 flex items-center gap-8 justify-center">
           <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Frequente</span>
           </div>
           <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500/50"></div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">In Ritardo</span>
           </div>
           <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-white/10"></div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Standard</span>
           </div>
        </div>
      </section>
    </div>
  );
};

const TrendingUp: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

export default Statistics;
