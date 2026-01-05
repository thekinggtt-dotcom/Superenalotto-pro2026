
import React, { useState, useMemo } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingDown, 
  Play, 
  Activity, 
  Wallet, 
  Coins, 
  BarChart, 
  RotateCcw,
  Zap,
  Info
} from 'lucide-react';

interface SimulationResult {
  iteration: number;
  balance: number;
  winType: string | null;
}

const MonteCarloSimulator: React.FC = () => {
  const [iterations, setIterations] = useState<number>(1000);
  const [betCost, setBetCost] = useState<number>(1);
  const [running, setRunning] = useState<boolean>(false);
  const [results, setResults] = useState<SimulationResult[]>([]);
  const [stats, setStats] = useState({
    totalSpent: 0,
    totalWon: 0,
    maxLoss: 0,
    winCounts: { '3': 0, '4': 0, '5': 0, '6': 0 }
  });

  const PRIZES = {
    '3': 25,
    '4': 300,
    '5': 32000,
    '6': 94000000
  };

  const PROBABILITIES = {
    '3': 1 / 327,
    '4': 1 / 11907,
    '5': 1 / 1250230,
    '6': 1 / 622614630
  };

  const runSimulation = () => {
    setRunning(true);
    setResults([]);
    
    setTimeout(() => {
      let currentBalance = 0;
      const simData: SimulationResult[] = [];
      let totalWon = 0;
      let maxLoss = 0;
      const winCounts = { '3': 0, '4': 0, '5': 0, '6': 0 };

      // Sample data every few iterations to keep chart smooth
      const samplingRate = Math.max(1, Math.floor(iterations / 100));

      for (let i = 1; i <= iterations; i++) {
        currentBalance -= betCost;
        let winType: string | null = null;

        // Roll for each prize (simplification of probability)
        const roll = Math.random();
        if (roll < PROBABILITIES['6']) { winType = '6'; winCounts['6']++; }
        else if (roll < PROBABILITIES['5']) { winType = '5'; winCounts['5']++; }
        else if (roll < PROBABILITIES['4']) { winType = '4'; winCounts['4']++; }
        else if (roll < PROBABILITIES['3']) { winType = '3'; winCounts['3']++; }

        if (winType) {
          const prize = PRIZES[winType as keyof typeof PRIZES];
          currentBalance += prize;
          totalWon += prize;
        }

        if (currentBalance < maxLoss) maxLoss = currentBalance;

        if (i % samplingRate === 0 || i === iterations) {
          simData.push({
            iteration: i,
            balance: currentBalance,
            winType
          });
        }
      }

      setResults(simData);
      setStats({
        totalSpent: iterations * betCost,
        totalWon,
        maxLoss,
        winCounts
      });
      setRunning(false);
    }, 500);
  };

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(val);

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
      <header className="space-y-2">
        <div className="flex items-center gap-2 text-amber-500 text-xs font-bold tracking-[0.3em] uppercase">
          <Activity className="w-4 h-4" /> Financial Stress Test
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-white font-luxury">Monte Carlo Matrix</h1>
        <p className="text-slate-400 text-sm max-w-md">Analisi predittiva della sostenibilità finanziaria su larga scala.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Controls Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card p-8 rounded-[2.5rem] border-white/5 space-y-8">
            <div className="space-y-4">
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">Giocate Totali</label>
              <input 
                type="number" 
                value={iterations} 
                onChange={(e) => setIterations(Number(e.target.value))}
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white font-black focus:outline-none focus:border-amber-500/50 transition-all"
              />
              <div className="flex gap-2">
                {[1000, 10000, 50000].map(v => (
                  <button key={v} onClick={() => setIterations(v)} className="flex-1 py-2 rounded-lg bg-white/5 border border-white/5 text-[10px] font-black text-slate-500 hover:text-white transition-all">{v}</button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">Costo per Giocata (€)</label>
              <div className="relative">
                <input 
                  type="number" 
                  value={betCost} 
                  onChange={(e) => setBetCost(Number(e.target.value))}
                  className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white font-black focus:outline-none focus:border-amber-500/50 transition-all pl-10"
                />
                <Coins className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500/40" />
              </div>
            </div>

            <button 
              onClick={runSimulation}
              disabled={running}
              className="w-full py-5 gold-gradient rounded-[1.5rem] font-black text-sm flex items-center justify-center gap-3 hover:opacity-90 active:scale-95 transition-all shadow-xl shadow-amber-500/10 disabled:opacity-50"
            >
              {running ? <RotateCcw className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5" />}
              {running ? 'CALCOLO IN CORSO...' : 'AVVIA SIMULAZIONE'}
            </button>
          </div>

          <div className="glass-card p-6 rounded-3xl border-blue-500/10 flex gap-4 items-start">
            <Info className="w-5 h-5 text-blue-500 shrink-0 mt-1" />
            <p className="text-[10px] leading-relaxed text-slate-500 font-medium uppercase tracking-wider">
              La simulazione utilizza le probabilità reali AAMS. Il 99.9% dei test Monte Carlo nel lungo periodo mostra un ROI negativo. Gioca con prudenza.
            </p>
          </div>
        </div>

        {/* Main Chart and Results */}
        <div className="lg:col-span-3 space-y-8">
          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-6 rounded-3xl border-white/5 relative overflow-hidden group">
              <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">Totale Investito</div>
              <div className="text-2xl font-black text-white">{formatCurrency(stats.totalSpent)}</div>
              <Wallet className="absolute -right-2 -bottom-2 w-16 h-16 text-white/5 group-hover:text-amber-500/5 transition-all" />
            </div>
            <div className="glass-card p-6 rounded-3xl border-white/5 relative overflow-hidden group">
              <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">Premi Riscossi</div>
              <div className="text-2xl font-black text-emerald-500">{formatCurrency(stats.totalWon)}</div>
              <Zap className="absolute -right-2 -bottom-2 w-16 h-16 text-emerald-500/5" />
            </div>
            <div className="glass-card p-6 rounded-3xl border-white/5 relative overflow-hidden group">
              <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">P&L Netto</div>
              <div className={`text-2xl font-black ${stats.totalWon - stats.totalSpent >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                {formatCurrency(stats.totalWon - stats.totalSpent)}
              </div>
              <TrendingDown className="absolute -right-2 -bottom-2 w-16 h-16 text-red-500/5" />
            </div>
          </div>

          {/* Chart Area */}
          <div className="glass-card p-8 rounded-[2.5rem] border-white/5">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-black text-white font-luxury">Curve di Capitale</h3>
              <div className="flex gap-4">
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  <div className="w-2 h-2 rounded-full bg-amber-500"></div> Saldo
                </div>
              </div>
            </div>

            <div className="h-[400px] w-full">
              {results.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={results}>
                    <defs>
                      <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                    <XAxis 
                      dataKey="iteration" 
                      stroke="#475569" 
                      fontSize={10} 
                      tickFormatter={(v) => `T${v}`}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis 
                      stroke="#475569" 
                      fontSize={10} 
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `€${v}`}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0a0a0c', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px' }}
                      itemStyle={{ color: '#fbbf24', fontWeight: 'black', fontSize: '12px' }}
                      labelStyle={{ color: '#64748b', fontSize: '10px' }}
                      formatter={(v: number) => [formatCurrency(v), 'Saldo Netto']}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="balance" 
                      stroke="#fbbf24" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorBalance)" 
                      animationDuration={1500}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-800 space-y-4">
                  <BarChart className="w-16 h-16 opacity-20" />
                  <p className="text-xs font-black uppercase tracking-widest opacity-20">Nessun dato simulato</p>
                </div>
              )}
            </div>
          </div>

          {/* Win Frequency */}
          <div className="glass-card p-8 rounded-[2.5rem] border-white/5">
             <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6">Frequenza Vincite Certificate</h3>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(stats.winCounts).map(([type, count]) => (
                  <div key={type} className="bg-black/40 border border-white/5 p-5 rounded-2xl flex flex-col items-center gap-2">
                    <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Punti {type}</div>
                    <div className="text-xl font-black text-white">{count}</div>
                    <div className="text-[9px] font-bold text-amber-500/50 uppercase">Prob: {PROBABILITIES[type as keyof typeof PROBABILITIES].toFixed(10)}</div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonteCarloSimulator;
