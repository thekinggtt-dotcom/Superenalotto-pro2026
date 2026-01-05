
import React, { useState, useEffect } from 'react';
import { LottoDraw } from '../types';
import { 
  Calendar, 
  ChevronRight, 
  TrendingUp, 
  Zap, 
  BarChart3, 
  AlertTriangle, 
  Crown, 
  RefreshCw, 
  Radio,
  Download,
  Smartphone,
  Info,
  MoreVertical,
  PlusSquare,
  ExternalLink,
  Share2,
  Copy,
  Check,
  Users
} from 'lucide-react';

interface Props {
  history: LottoDraw[];
  isSyncing?: boolean;
  lastSync?: Date | null;
}

const Dashboard: React.FC<Props> = ({ history, isSyncing, lastSync }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showGuide, setShowGuide] = useState(false);
  const [isCopying, setIsCopying] = useState(false);
  
  const latestDraw = history[0] || { date: 'N/A', numbers: [0,0,0,0,0,0], jolly: 0, superstar: 0 };

  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') setDeferredPrompt(null);
    } else {
      setShowGuide(true);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'SuperEnalotto Pro 2026',
      text: 'Usa l\'AI di Gemini per le tue giocate al SuperEnalotto. Installa l\'app Pro 2026 ora!',
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Share failed', err);
      }
    } else {
      // Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        setIsCopying(true);
        setTimeout(() => setIsCopying(false), 3000);
      } catch (err) {
        console.error('Clipboard failed', err);
      }
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-amber-500 text-xs font-bold tracking-[0.3em] uppercase">
              <Crown className="w-4 h-4" /> Area Riservata
            </div>
            <div className={`flex items-center gap-2 px-2 py-0.5 rounded-full border text-[9px] font-black uppercase tracking-widest ${isSyncing ? 'border-amber-500/30 text-amber-500 animate-pulse' : 'border-emerald-500/30 text-emerald-500'}`}>
              <Radio className="w-3 h-3" />
              {isSyncing ? 'Live Syncing...' : 'Realtime Active'}
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white font-luxury">Status Pannello</h1>
          <div className="flex items-center gap-2 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
            {lastSync ? `Ultimo aggiornamento: ${lastSync.toLocaleTimeString()}` : 'In attesa di sincronizzazione...'}
          </div>
        </div>

        <div className="px-6 py-4 rounded-3xl bg-amber-500/5 border border-amber-500/10 flex items-center gap-4 group hover:border-amber-500/30 transition-all cursor-default">
          <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-black font-black shadow-lg shadow-amber-500/20 shine-effect">
            €
          </div>
          <div>
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Jackpot Stimato</div>
            <div className="text-2xl font-black gold-text-gradient">€ 94.200.000</div>
          </div>
        </div>
      </header>

      {/* Sharing & Distribution Module */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Share Card */}
        <div className="glass-card rounded-[2.5rem] p-6 border-amber-500/10 bg-gradient-to-br from-white/5 to-transparent flex flex-col justify-between group">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/20">
              <Users className="w-6 h-6 text-amber-500" />
            </div>
            <div className="text-right">
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block">Condivisione</span>
              <span className="text-xs font-bold text-white uppercase">Network Amici</span>
            </div>
          </div>
          <div className="mb-6">
            <h3 className="text-lg font-black text-white uppercase tracking-tight">Condividi l'Algoritmo</h3>
            <p className="text-[10px] text-slate-500 font-medium leading-relaxed mt-1">Permetti ad altri di accedere alle previsioni AI inviando questo link.</p>
          </div>
          <button 
            onClick={handleShare}
            className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white/10 active:scale-95 transition-all"
          >
            {isCopying ? (
              <><Check className="w-4 h-4 text-emerald-500" /> Link Copiato!</>
            ) : (
              <><Share2 className="w-4 h-4 text-amber-500" /> Invia a un Amico</>
            )}
          </button>
        </div>

        {/* Installation Card */}
        <div className="glass-card rounded-[2.5rem] p-6 border-blue-500/10 bg-gradient-to-br from-blue-500/5 to-transparent flex flex-col justify-between group">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20">
              <Smartphone className="w-6 h-6 text-blue-500" />
            </div>
            <div className="text-right">
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block">Accesso</span>
              <span className="text-xs font-bold text-white uppercase">App Nativa</span>
            </div>
          </div>
          <div className="mb-6">
            <h3 className="text-lg font-black text-white uppercase tracking-tight">Installa APK Cloud</h3>
            <p className="text-[10px] text-slate-500 font-medium leading-relaxed mt-1">Crea un collegamento diretto sulla tua Home per velocità massima.</p>
          </div>
          <button 
            onClick={handleInstallClick}
            className="w-full py-4 gold-gradient rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 shadow-lg shadow-amber-500/10 active:scale-95 transition-all"
          >
            <Download className="w-4 h-4" />
            {deferredPrompt ? 'Installa Ora' : 'Come Installare'}
          </button>
        </div>
      </section>

      {showGuide && (
          <div className="glass-card p-8 rounded-[2.5rem] border-amber-500/20 animate-in slide-in-from-top-4 duration-500 space-y-6">
              <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0">
                      <Info className="w-5 h-5 text-amber-500" />
                  </div>
                  <div className="space-y-2">
                      <h3 className="text-lg font-black text-white uppercase tracking-tight">Guida all'Installazione</h3>
                      <p className="text-xs text-slate-400 leading-relaxed font-medium">Questa è una PWA (Progressive Web App). Non serve scaricare file pesanti: basta aggiungerla alla schermata Home per avere la stessa icona e velocità di un'app tradizionale.</p>
                  </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-4 p-5 rounded-2xl bg-black/40 border border-white/5">
                      <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-black">1</div>
                      <p className="text-[10px] font-bold uppercase tracking-wide text-slate-300">Apri il menu browser <MoreVertical className="w-3 h-3 inline ml-1 opacity-50" /></p>
                  </div>
                  <div className="flex items-center gap-4 p-5 rounded-2xl bg-black/40 border border-white/5">
                      <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-black">2</div>
                      <p className="text-[10px] font-bold uppercase tracking-wide text-slate-300">Scegli "Aggiungi a Home" <PlusSquare className="w-3 h-3 inline ml-1 opacity-50" /></p>
                  </div>
              </div>
              
              <button 
                  onClick={() => setShowGuide(false)}
                  className="w-full py-3 text-[10px] font-black text-amber-500 uppercase tracking-widest border border-amber-500/20 rounded-xl hover:bg-amber-500/5 transition-all"
              >
                  Ho capito, chiudi guida
              </button>
          </div>
      )}

      {/* Hero: Last Draw */}
      <section className="glass-card rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden group">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-500/5 blur-[100px] rounded-full group-hover:bg-amber-500/10 transition-all duration-700"></div>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              <Calendar className="w-3 h-3 text-amber-500" /> 
              Estrazione del {latestDraw.date !== 'N/A' ? new Date(latestDraw.date).toLocaleDateString('it-IT', { day: '2-digit', month: 'long', year: 'numeric' }) : 'Caricamento...'}
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Ultimi Risultati Validati</h2>
          </div>
          
          <div className={`flex flex-wrap gap-4 items-center justify-center md:justify-end transition-opacity duration-500 ${isSyncing ? 'opacity-30' : 'opacity-100'}`}>
            {latestDraw.numbers.map((n, i) => (
              <div key={i} className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-xl md:text-2xl font-black text-white shadow-2xl transition-all duration-300 hover:border-amber-500/50 hover:-translate-y-1">
                {n || '?'}
              </div>
            ))}
            <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-2xl bg-red-500/10 border border-red-500/30 text-xl md:text-2xl font-black text-red-500 shadow-2xl shadow-red-500/5 transition-all duration-300 hover:border-red-500/60 hover:-translate-y-1">
              {latestDraw.jolly || '?'}
            </div>
            <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-2xl bg-amber-500/20 border border-amber-500/40 text-xl md:text-2xl font-black text-amber-400 shadow-2xl shadow-amber-500/10 transition-all duration-300 hover:border-amber-500 hover:-translate-y-1 shine-effect">
              {latestDraw.superstar || '?'}
            </div>
          </div>
        </div>
      </section>

      {/* Grid: Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-8 rounded-3xl flex flex-col gap-6 relative group overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Data Integrity</span>
            <div className="p-2 bg-emerald-500/10 rounded-lg"><Zap className="text-emerald-400 w-4 h-4" /></div>
          </div>
          <div className="flex items-end gap-3">
            <span className="text-5xl font-black text-white">100%</span>
            <span className="text-xs text-emerald-400 font-bold pb-2">Sync OK</span>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 w-full"></div>
          </div>
        </div>
        
        <div className="glass-card p-8 rounded-3xl flex flex-col gap-6 relative group overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Estrazioni Caricate</span>
            <div className="p-2 bg-blue-500/10 rounded-lg"><BarChart3 className="text-blue-400 w-4 h-4" /></div>
          </div>
          <div className="flex items-end gap-3">
            <span className="text-5xl font-black text-white">{history.length}</span>
            <span className="text-xs text-blue-400 font-bold pb-2">Punti Dati</span>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-[60%]"></div>
          </div>
        </div>

        <div className="glass-card p-8 rounded-3xl flex flex-col gap-6 relative group overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Status Engine</span>
            <div className="p-2 bg-amber-500/10 rounded-lg"><Crown className="text-amber-500 w-4 h-4" /></div>
          </div>
          <div className="flex items-end gap-3">
            <span className="text-5xl font-black text-white">PRO</span>
            <span className="text-xs text-amber-400 font-bold pb-2">2026 Edition</span>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full gold-gradient w-full"></div>
          </div>
        </div>
      </div>

      {/* History List */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full shadow-[0_0_10px_rgba(251,191,36,0.8)]"></div>
            Archivio Realtime (Ultimi 10)
          </h2>
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
            Sincronizzato via Google Search Grounding
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {history.length > 0 ? history.map((draw, idx) => (
            <div key={idx} className="glass-card p-5 rounded-2xl flex items-center justify-between group hover:bg-white/10 transition-all cursor-pointer border-white/5">
              <div className="flex items-center gap-8">
                <span className="text-slate-600 text-[10px] font-black uppercase tracking-[0.2em] w-24">
                  {draw.date !== 'N/A' ? draw.date.split('-').reverse().join('.') : 'Pending'}
                </span>
                <div className="flex gap-2">
                  {draw.numbers.map(n => (
                    <span key={n} className="w-9 h-9 rounded-xl bg-black/40 border border-white/5 flex items-center justify-center text-xs font-black text-slate-300 group-hover:border-white/10">{n}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                  <span className="text-xs font-black text-red-500/80">{draw.jolly}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                  <span className="text-xs font-black text-amber-500/80">{draw.superstar}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-800 group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          )) : (
            <div className="py-20 text-center opacity-20">
              <RefreshCw className="w-12 h-12 mx-auto animate-spin mb-4" />
              <p className="font-black uppercase tracking-widest text-xs">Ricerca estrazioni in corso...</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
