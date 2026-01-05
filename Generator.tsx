
import React, { useState, useMemo } from 'react';
import { 
  Dice5, 
  Layers, 
  Zap, 
  Copy, 
  Check, 
  Trash2, 
  Fingerprint, 
  Settings2, 
  Plus, 
  Minus,
  Calculator,
  Flame,
  Snowflake,
  Filter
} from 'lucide-react';
import { LottoDraw } from '../types';

interface Props {
  history: LottoDraw[];
}

interface GeneratedComb {
  numbers: number[];
  strategy: string;
  sum: number;
  evenCount: number;
  oddCount: number;
}

const Generator: React.FC<Props> = ({ history }) => {
  const [combinations, setCombinations] = useState<GeneratedComb[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [includedNumbers, setIncludedNumbers] = useState<number[]>([]);
  const [excludedNumbers, setExcludedNumbers] = useState<number[]>([]);
  const [sumRange, setSumRange] = useState({ min: 150, max: 350 });

  const stats = useMemo(() => {
    const freq: Record<number, number> = {};
    const lastSeen: Record<number, number> = {};
    for(let i=1; i<=90; i++) {
        freq[i] = 0;
        lastSeen[i] = history.length;
    }
    history.forEach((draw, idx) => {
        draw.numbers.forEach(n => {
            freq[n] = (freq[n] || 0) + 1;
            if (lastSeen[n] === history.length) lastSeen[n] = idx;
        });
    });
    const sortedFreq = Object.entries(freq).sort((a,b) => b[1] - a[1]).map(e => Number(e[0]));
    const sortedDelay = Object.entries(lastSeen).sort((a,b) => b[1] - a[1]).map(e => Number(e[0]));
    return { hot: sortedFreq.slice(0, 15), cold: sortedDelay.slice(0, 15) };
  }, [history]);

  const toggleNumber = (n: number, type: 'include' | 'exclude') => {
    if (type === 'include') {
        if (includedNumbers.includes(n)) setIncludedNumbers(prev => prev.filter(x => x !== n));
        else if (includedNumbers.length < 5) {
            setIncludedNumbers(prev => [...prev, n]);
            setExcludedNumbers(prev => prev.filter(x => x !== n));
        }
    } else {
        if (excludedNumbers.includes(n)) setExcludedNumbers(prev => prev.filter(x => x !== n));
        else {
            setExcludedNumbers(prev => [...prev, n]);
            setIncludedNumbers(prev => prev.filter(x => x !== n));
        }
    }
  };

  const generateAdvanced = (strategy: 'random' | 'balanced' | 'hot' | 'cold') => {
    let attempts = 0;
    let found = false;
    let finalNums: number[] = [];

    while (!found && attempts < 500) {
        attempts++;
        let pool: number[] = [];
        if (strategy === 'hot') pool = [...stats.hot];
        else if (strategy === 'cold') pool = [...stats.cold];
        else pool = Array.from({length: 90}, (_, i) => i + 1);

        pool = pool.filter(n => !excludedNumbers.includes(n));
        let current: number[] = [...includedNumbers];
        while(current.length < 6) {
            const pick = pool[Math.floor(Math.random() * pool.length)];
            if (!current.includes(pick)) current.push(pick);
        }

        current.sort((a,b) => a-b);
        const sum = current.reduce((a,b) => a+b, 0);
        const evens = current.filter(n => n % 2 === 0).length;

        let valid = true;
        if (sum < sumRange.min || sum > sumRange.max) valid = false;
        if (strategy === 'balanced' && (evens < 2 || evens > 4)) valid = false;

        if (valid) {
            finalNums = current;
            found = true;
        }
    }

    if (found) {
        const sumVal = finalNums.reduce((a,b) => a+b, 0);
        const evenCount = finalNums.filter(n => n % 2 === 0).length;
        setCombinations([{
            numbers: finalNums,
            strategy: strategy.toUpperCase(),
            sum: sumVal,
            evenCount,
            oddCount: 6 - evenCount
        }, ...combinations]);
    }
  };

  const copyToClipboard = (nums: number[], idx: number) => {
    navigator.clipboard.writeText(nums.join(', '));
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-8 pb-10">
      <header className="space-y-1">
        <div className="flex items-center gap-2 text-amber-500 text-[10px] font-black tracking-widest uppercase">
          <Settings2 className="w-4 h-4" /> Generator V2
        </div>
        <h1 className="text-3xl font-black text-white font-luxury">Generatore Matrix</h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
            <section className="glass-card p-6 rounded-3xl border-white/5 space-y-6">
                <h3 className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                    <Filter className="w-4 h-4 text-amber-500" /> Filtri Estrazione
                </h3>
                
                <div className="space-y-6">
                    <div className="space-y-2">
                        <div className="flex justify-between text-[9px] font-black text-slate-500 uppercase">
                          <span>Somma Min: {sumRange.min}</span>
                          <span>Somma Max: {sumRange.max}</span>
                        </div>
                        <input type="range" min="21" max="525" value={sumRange.min} onChange={(e) => setSumRange({...sumRange, min: parseInt(e.target.value)})} className="w-full accent-amber-500 h-1.5 bg-white/5 rounded-full" />
                        <input type="range" min="21" max="525" value={sumRange.max} onChange={(e) => setSumRange({...sumRange, max: parseInt(e.target.value)})} className="w-full accent-amber-500 h-1.5 bg-white/5 rounded-full" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <span className="text-[9px] font-black text-emerald-500/70 uppercase tracking-widest">Includi</span>
                            <div className="flex flex-wrap gap-1 min-h-[30px]">
                                {includedNumbers.map(n => (
                                    <button key={n} onClick={() => toggleNumber(n, 'include')} className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-black text-emerald-400">
                                        {n}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <span className="text-[9px] font-black text-red-500/70 uppercase tracking-widest">Escludi</span>
                            <div className="flex flex-wrap gap-1 min-h-[30px]">
                                {excludedNumbers.map(n => (
                                    <button key={n} onClick={() => toggleNumber(n, 'exclude')} className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-[10px] font-black text-red-400">
                                        {n}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="glass-card p-4 rounded-3xl border-white/5">
                <div className="grid grid-cols-6 sm:grid-cols-10 gap-1.5 h-[280px] overflow-y-auto pr-1 custom-scrollbar">
                    {Array.from({length: 90}, (_, i) => i + 1).map(n => {
                        const isInc = includedNumbers.includes(n);
                        const isExc = excludedNumbers.includes(n);
                        return (
                            <button 
                                key={n}
                                onClick={() => toggleNumber(n, isInc ? 'include' : isExc ? 'exclude' : 'include')}
                                className={`aspect-square flex items-center justify-center rounded-xl text-[10px] font-black border transition-all active:scale-90
                                    ${isInc ? 'bg-emerald-500 border-emerald-400 text-black' : 
                                      isExc ? 'bg-red-500/20 border-red-500/50 text-red-400' : 
                                      'bg-white/5 border-white/5 text-slate-500'}
                                `}
                            >
                                {n}
                            </button>
                        );
                    })}
                </div>
            </section>
        </div>

        <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { id: 'random', label: 'RNG', icon: Dice5 },
                    { id: 'balanced', label: 'Balanced', icon: Layers },
                    { id: 'hot', label: 'Hot', icon: Flame },
                    { id: 'cold', label: 'Cold', icon: Snowflake },
                ].map((s) => {
                    const Icon = s.icon;
                    return (
                        <button key={s.id} onClick={() => generateAdvanced(s.id as any)} className="glass-card p-4 rounded-2xl flex flex-col items-center gap-2 active:bg-amber-500/10">
                            <Icon className="w-5 h-5 text-amber-500" />
                            <span className="text-[9px] font-black text-white uppercase">{s.label}</span>
                        </button>
                    );
                })}
            </div>

            <div className="space-y-3">
                {combinations.map((comb, idx) => (
                    <div key={idx} className="glass-card p-4 md:p-6 rounded-3xl border-white/5 flex flex-col gap-4 animate-in slide-in-from-right-4">
                        <div className="flex items-center justify-between">
                            <div className="flex gap-2">
                                <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 rounded-full text-[8px] font-black text-amber-500 uppercase">{comb.strategy}</span>
                                <span className="text-[8px] font-bold text-slate-500 uppercase">Sum: {comb.sum}</span>
                            </div>
                            <button onClick={() => copyToClipboard(comb.numbers, idx)} className="text-slate-500 active:text-amber-500">
                                {copiedIndex === idx ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                            </button>
                        </div>
                        <div className="flex justify-between items-center overflow-x-auto no-scrollbar gap-2 py-1">
                            {comb.numbers.map(n => (
                                <div key={n} className="min-w-[40px] h-10 md:min-w-[50px] md:h-12 rounded-xl bg-black/60 border border-white/5 flex items-center justify-center font-black text-sm text-slate-200">
                                    {n}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Generator;
