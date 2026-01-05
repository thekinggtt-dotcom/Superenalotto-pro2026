
import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  BarChart3, 
  Sparkles, 
  Dice5, 
  LayoutDashboard,
  ShieldCheck,
  AlertTriangle,
  LineChart,
  BookOpen,
  RefreshCw,
  Menu,
  X
} from 'lucide-react';
import { AppView, LottoDraw } from './types';
import Dashboard from './components/Dashboard';
import AIPredictor from './components/AIPredictor';
import Statistics from './components/Statistics';
import Generator from './components/Generator';
import MonteCarloSimulator from './components/MonteCarloSimulator';
import Education from './components/Education';
import { fetchRealtimeDraws } from './services/lottoService';

const MOCK_INITIAL: LottoDraw[] = [
  { date: '2025-05-15', numbers: [12, 34, 56, 78, 89, 4], jolly: 15, superstar: 22 },
];

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>(AppView.DASHBOARD);
  const [history, setHistory] = useState<LottoDraw[]>(MOCK_INITIAL);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<Date | null>(null);

  const syncDraws = async () => {
    setIsSyncing(true);
    try {
      const liveData = await fetchRealtimeDraws();
      if (liveData && liveData.length > 0) {
        setHistory(liveData);
        setLastSync(new Date());
      }
    } catch (error) {
      console.error("Sync failed:", error);
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    syncDraws();
    // Scroll to top on view change
    window.scrollTo(0, 0);
  }, [activeView]);

  const tabs = [
    { id: AppView.DASHBOARD, label: 'Home', icon: LayoutDashboard },
    { id: AppView.PREDICTOR, label: 'AI', icon: Sparkles },
    { id: AppView.STATISTICS, label: 'Dati', icon: BarChart3 },
    { id: AppView.GENERATOR, label: 'Generator', icon: Dice5 },
    { id: AppView.MONTE_CARLO, label: 'Profit', icon: LineChart },
    { id: AppView.EDUCATION, label: 'Academy', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col selection:bg-amber-500/30">
      {/* Top Header - Sticky but minimal on mobile */}
      <header className="sticky top-0 z-[100] glass px-4 py-3 md:py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 gold-gradient rounded-xl shadow-lg shadow-amber-500/10">
              <Trophy className="text-black w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm md:text-lg font-black tracking-widest gold-text-gradient font-luxury leading-tight">
                PRO 2026
              </span>
              <span className="text-[8px] text-slate-500 uppercase tracking-widest font-bold">
                Predictive Suite
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <button 
                onClick={syncDraws}
                disabled={isSyncing}
                className="p-2 rounded-full bg-white/5 border border-white/10 active:scale-90 transition-transform"
              >
                <RefreshCw className={`w-4 h-4 text-amber-500 ${isSyncing ? 'animate-spin' : ''}`} />
              </button>
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/5 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                <ShieldCheck className="w-3 h-3 text-amber-500" />
                V.4.2 Secure
              </div>
          </div>
        </div>

        {/* Desktop Navigation Tabs */}
        <nav className="hidden md:flex max-w-7xl mx-auto mt-4 items-center gap-1 bg-black/40 p-1.5 rounded-2xl border border-white/5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id)}
                className={`flex-1 flex items-center justify-center gap-3 px-6 py-3 rounded-xl transition-all duration-300 relative group ${
                  activeView === tab.id 
                  ? 'text-amber-400 bg-amber-500/5' 
                  : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <Icon className={`w-4 h-4 ${activeView === tab.id ? 'scale-110' : ''}`} />
                <span className="text-xs font-bold tracking-wide uppercase">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-12 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
            {activeView === AppView.DASHBOARD && <Dashboard history={history} isSyncing={isSyncing} lastSync={lastSync} />}
            {activeView === AppView.PREDICTOR && <AIPredictor history={history} />}
            {activeView === AppView.STATISTICS && <Statistics history={history} />}
            {activeView === AppView.GENERATOR && <Generator history={history} />}
            {activeView === AppView.MONTE_CARLO && <MonteCarloSimulator />}
            {activeView === AppView.EDUCATION && <Education />}
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation - Android Style */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-[100] bg-[#0a0a0c]/90 backdrop-blur-xl border-t border-white/5 px-2 py-3 pb-safe">
        <div className="flex items-center justify-around">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeView === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id)}
                className={`flex flex-col items-center gap-1.5 transition-all duration-300 flex-1 py-1 ${
                  isActive ? 'text-amber-500' : 'text-slate-500'
                }`}
              >
                <div className={`p-1.5 rounded-xl transition-all ${isActive ? 'bg-amber-500/10 scale-110' : ''}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[9px] font-black uppercase tracking-tighter">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <footer className="hidden md:block py-8 px-4 border-t border-white/5 opacity-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em]">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-3 h-3 text-amber-700" />
            Gioca Responsabilmente - Vietato ai minori di 18 anni
          </div>
          <div>(c) 2026 SUPERENALOTTO PRO - AI POWERED</div>
        </div>
      </footer>
    </div>
  );
};

export default App;
