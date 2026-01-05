
import React, { useState } from 'react';
import { Sparkles, Brain, Loader2, Info, Star, Zap, Database, ChevronDown, ChevronUp, Fingerprint, Target, User, Cpu, AlertCircle, Plus, Minus, RotateCcw, Activity, ShieldCheck, Terminal } from 'lucide-react';
import { PredictionResult, LottoDraw } from '../types';
import { getAIPrediction, getStatisticalInsights } from '../services/geminiService';

interface Props {
  history: LottoDraw[];
}

const AIPredictor: React.FC<Props> = ({ history }) => {
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [insights, setInsights] = useState<string>("");
  const [manualJolly, setManualJolly] = useState<number | "">("");
  const [manualSuperstar, setManualSuperstar] = useState<number | "">("");
  const [historyLimit, setHistoryLimit] = useState<number>(10);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const jollyValue = manualJolly === "" ? null : Number(manualJolly);
      const superstarValue = manualSuperstar === "" ? null : Number(manualSuperstar);
      const [pred, ins] = await Promise.all([
        getAIPrediction(history.slice(0, historyLimit), jollyValue, superstarValue),
        getStatisticalInsights(history.slice(0, historyLimit))
      ]);
      setPrediction(pred);
      setInsights(ins);
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const adjustValue = (current: number | "", setter: (v: number | "") => void, delta: number) => {
    if (current === "") {
      setter(delta > 0 ? 1 : 90);
      return;
    }
    const next = Number(current) + delta;
    if (next >= 1 && next <= 90) {
      setter(next);
    }
  };

  const isJollyValid = manualJolly !== "" && manualJolly >= 1 && manualJolly <= 90;
  const isJollyError = manualJolly !== "" && (manualJolly < 1 || manualJolly > 90);
  
  const isSuperstarValid = manualSuperstar !== "" && manualSuperstar >= 1 && manualSuperstar <= 90;
  const isSuperstarError = manualSuperstar !== "" && (manualSuperstar < 1 || manualSuperstar > 90);

  // Confidence status text
  const getConfidenceStatus = (score: number) => {
    if (score > 85) return { label: 'Ottimale', color: 'text-emerald-500' };
    if (score > 70) return { label: 'Elevata', color: 'text-blue-500' };
    if (score > 50) return { label: 'Bilanciata', color: 'text-amber-500' };
    return { label: 'Speculativa', color: 'text-red-500' };
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="space-y-1">
        <div className="flex items-center gap-2 text-amber-500 text-[10px] font-black uppercase tracking-widest">
          <Brain className="w-4 h-4" /> AI Processor
        </div>
        <h1 className="text-3xl font-black text-white font-luxury">Previsione Neurale</h1>
      </header>

      <div className="grid grid-cols-1 gap-6">
        <div className="glass-card rounded-[2.5rem] p-6 md:p-10 flex flex-col gap-8 border-amber-500/10">
          <div className="flex items-center gap-4 border-b border-white/5 pb-4">
             <div className="p-3 bg-amber-500/5 rounded-2xl border border-amber-500/10">
                <Fingerprint className="w-8 h-8 text-amber-500" />
             </div>
             <div>
                <h3 className="text-lg font-black text-white font-luxury">Vettore Dati</h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Configurazione Parametri AI</p>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Input Jolly Control */}
            <div className="space-y-4">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Numero Jolly</label>
                  {isJollyValid ? <span className="text-[8px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500 font-black uppercase border border-amber-500/20">Manuale</span> : <span className="text-[8px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-500 font-black uppercase border border-blue-500/20">Auto AI</span>}
                </div>
                <button 
                  onClick={() => setManualJolly("")}
                  className={`flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest transition-all ${manualJolly === "" ? 'opacity-20 cursor-default' : 'text-amber-500 hover:text-amber-400'}`}
                  disabled={manualJolly === ""}
                >
                  <RotateCcw className="w-3 h-3" /> Reset Auto
                </button>
              </div>

              <div className="flex items-center gap-2 bg-black/40 p-1.5 rounded-[2rem] border border-white/5 shadow-inner">
                <button 
                  onClick={() => adjustValue(manualJolly, setManualJolly, -1)}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-all active:scale-90"
                >
                  <Minus className="w-5 h-5" />
                </button>
                
                <div className="flex-1 relative">
                  <input 
                    type="number" 
                    min="1" 
                    max="90" 
                    value={manualJolly} 
                    onChange={(e) => setManualJolly(e.target.value === "" ? "" : Number(e.target.value))} 
                    placeholder="AUTO" 
                    className={`w-full bg-transparent text-center text-xl font-black text-white outline-none transition-all placeholder:text-slate-800
                      ${isJollyError ? 'text-red-500' : ''}
                    `} 
                  />
                  {isJollyError && (
                    <div className="absolute -bottom-4 left-0 w-full text-center">
                      <span className="text-[7px] font-black text-red-500 uppercase tracking-tighter">1-90</span>
                    </div>
                  )}
                </div>

                <button 
                  onClick={() => adjustValue(manualJolly, setManualJolly, 1)}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-all active:scale-90"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Input Superstar Control */}
            <div className="space-y-4">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Numero Superstar</label>
                  {isSuperstarValid ? <span className="text-[8px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500 font-black uppercase border border-amber-500/20">Manuale</span> : <span className="text-[8px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-500 font-black uppercase border border-blue-500/20">Auto AI</span>}
                </div>
                <button 
                  onClick={() => setManualSuperstar("")}
                  className={`flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest transition-all ${manualSuperstar === "" ? 'opacity-20 cursor-default' : 'text-amber-500 hover:text-amber-400'}`}
                  disabled={manualSuperstar === ""}
                >
                  <RotateCcw className="w-3 h-3" /> Reset Auto
                </button>
              </div>

              <div className="flex items-center gap-2 bg-black/40 p-1.5 rounded-[2rem] border border-white/5 shadow-inner">
                <button 
                  onClick={() => adjustValue(manualSuperstar, setManualSuperstar, -1)}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-all active:scale-90"
                >
                  <Minus className="w-5 h-5" />
                </button>
                
                <div className="flex-1 relative">
                  <input 
                    type="number" 
                    min="1" 
                    max="90" 
                    value={manualSuperstar} 
                    onChange={(e) => setManualSuperstar(e.target.value === "" ? "" : Number(e.target.value))} 
                    placeholder="AUTO" 
                    className={`w-full bg-transparent text-center text-xl font-black text-white outline-none transition-all placeholder:text-slate-800
                      ${isSuperstarError ? 'text-red-500' : ''}
                    `} 
                  />
                  {isSuperstarError && (
                    <div className="absolute -bottom-4 left-0 w-full text-center">
                      <span className="text-[7px] font-black text-red-500 uppercase tracking-tighter">1-90</span>
                    </div>
                  )}
                </div>

                <button 
                  onClick={() => adjustValue(manualSuperstar, setManualSuperstar, 1)}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-all active:scale-90"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button 
              onClick={handleGenerate} 
              disabled={loading || isJollyError || isSuperstarError} 
              className="w-full py-6 gold-gradient rounded-[2rem] font-black text-sm flex items-center justify-center gap-3 active:scale-[0.98] transition-all disabled:opacity-30 disabled:grayscale shadow-2xl shadow-amber-500/20 shine-effect"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin text-black/60" /> : <Sparkles className="w-6 h-6 text-black/80" />}
              {loading ? 'CALCOLO QUANTISTICO IN CORSO...' : 'GENERA PREVISIONE PRO 2026'}
            </button>
          </div>

          {prediction && (
            <div className="pt-10 border-t border-white/5 animate-in zoom-in-95 space-y-12">
              {/* Combinazione Output */}
              <div className="space-y-6">
                 <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Configurazione Ottimale Suggerita</div>
                 <div className="flex flex-wrap gap-3 justify-center">
                    {prediction.combination.sort((a,b) => a-b).map(n => (
                      <div key={n} className="w-14 h-14 md:w-20 md:h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-xl md:text-3xl font-black text-white shadow-2xl relative group overflow-hidden">
                        <div className="absolute inset-0 bg-amber-500/0 group-hover:bg-amber-500/5 transition-all"></div>
                        <span className="relative z-10">{n}</span>
                      </div>
                    ))}
                 </div>
              </div>

              {/* Jolly & Superstar Grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 rounded-[2.5rem] bg-red-500/5 border border-red-500/20 flex flex-col items-center gap-2 group hover:bg-red-500/10 transition-all shadow-xl shadow-red-500/5">
                  <div className="text-[10px] font-black text-red-500/70 uppercase tracking-widest">Numero Jolly</div>
                  <div className="text-4xl font-black text-red-500">{prediction.jolly}</div>
                  <div className="text-[8px] font-bold text-slate-600 uppercase flex items-center gap-1.5 mt-1">
                    {manualJolly !== "" ? <><User className="w-2.5 h-2.5" /> Scelta Utente</> : <><Cpu className="w-2.5 h-2.5" /> Calcolo AI</>}
                  </div>
                </div>
                <div className="p-6 rounded-[2.5rem] bg-amber-500/5 border border-amber-500/20 flex flex-col items-center gap-2 group hover:bg-amber-500/10 transition-all shadow-xl shadow-amber-500/5 overflow-hidden">
                  <div className="text-[10px] font-black text-amber-500/70 uppercase tracking-widest">Numero Superstar</div>
                  <div className="text-4xl font-black text-amber-500 shine-effect">{prediction.superstar}</div>
                  <div className="text-[8px] font-bold text-slate-600 uppercase flex items-center gap-1.5 mt-1">
                    {manualSuperstar !== "" ? <><User className="w-2.5 h-2.5" /> Scelta Utente</> : <><Cpu className="w-2.5 h-2.5" /> Calcolo AI</>}
                  </div>
                </div>
              </div>

              {/* AI Logic & Confidence (ENHANCED) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Reasoning Panel */}
                <div className="relative p-8 bg-[#0a0a0c] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl group">
                  <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                     <Terminal className="w-32 h-32 text-amber-500" />
                  </div>
                  <div className="flex items-center gap-3 mb-6">
                     <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shadow-[0_0_10px_rgba(251,191,36,0.5)]"></div>
                     <span className="text-[11px] font-black text-white uppercase tracking-[0.2em]">Neural Logic Engine</span>
                  </div>
                  <div className="space-y-4">
                    <p className="text-[13px] md:text-sm text-slate-400 italic leading-relaxed font-medium bg-white/5 p-5 rounded-2xl border-l-2 border-amber-500 shadow-inner">
                      "{prediction.reasoning}"
                    </p>
                    <div className="flex gap-2">
                       <div className="px-2 py-1 rounded bg-amber-500/5 border border-amber-500/10 text-[8px] font-bold text-amber-600 uppercase">Pattern Synthesis</div>
                       <div className="px-2 py-1 rounded bg-amber-500/5 border border-amber-500/10 text-[8px] font-bold text-amber-600 uppercase">Skew Analysis</div>
                    </div>
                  </div>
                </div>

                {/* Confidence Panel */}
                <div className="relative p-8 bg-[#0a0a0c] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
                  <div className="flex items-center gap-3 mb-8">
                     <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                     <span className="text-[11px] font-black text-white uppercase tracking-[0.2em]">Affidabilità Statistica</span>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-end justify-between">
                      <div className="space-y-1">
                        <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Score Neurale</div>
                        <div className="text-4xl font-black text-white">{prediction.confidence}%</div>
                      </div>
                      <div className={`text-[10px] font-black uppercase px-3 py-1.5 rounded-full border border-white/5 ${getConfidenceStatus(prediction.confidence).color} bg-white/5`}>
                        {getConfidenceStatus(prediction.confidence).label}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/5 p-0.5">
                        <div 
                          className="h-full gold-gradient rounded-full shadow-[0_0_15px_rgba(251,191,36,0.4)] transition-all duration-[2000ms] ease-out relative" 
                          style={{ width: `${prediction.confidence}%` }}
                        >
                          <div className="absolute top-0 right-0 h-full w-4 bg-white/20 blur-sm"></div>
                        </div>
                      </div>
                      <div className="flex justify-between text-[8px] font-bold text-slate-700 uppercase tracking-tighter">
                        <span>Min Threshold</span>
                        <span>Max Probability</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                       <div className="flex items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/5">
                          <ShieldCheck className="w-4 h-4 text-emerald-500" />
                          <div className="text-[8px] font-black text-slate-500 uppercase">Integrity OK</div>
                       </div>
                       <div className="flex items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/5">
                          <Activity className="w-4 h-4 text-blue-500" />
                          <div className="text-[8px] font-black text-slate-500 uppercase">Realtime Data</div>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {insights && (
          <div className="glass-card p-8 rounded-[2.5rem] border-white/5 animate-in slide-in-from-bottom-4 duration-1000">
            <h4 className="text-[11px] font-black text-amber-500 uppercase tracking-widest mb-6 flex items-center gap-3">
              <Info className="w-5 h-5" /> Suggerimenti del Motore Statistico
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {insights.split('\n').filter(l => l.trim()).map((line, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 group hover:border-amber-500/30 transition-all">
                  <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0 group-hover:scale-125 transition-transform" />
                  <p className="text-xs text-slate-400 font-bold leading-relaxed">{line.replace(/^[-\d.]\s*/, '')}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIPredictor;
