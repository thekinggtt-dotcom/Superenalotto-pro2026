
import React from 'react';
import { 
  BookOpen, 
  Binary, 
  HelpCircle, 
  Sigma, 
  AlertCircle, 
  ChevronRight,
  Target,
  Scale
} from 'lucide-react';

const Education: React.FC = () => {
  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
      <header className="space-y-2">
        <div className="flex items-center gap-2 text-amber-500 text-xs font-bold tracking-[0.3em] uppercase">
          <BookOpen className="w-4 h-4" /> Math Academy
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-white font-luxury">Scienza del Caos</h1>
        <p className="text-slate-400 text-sm max-w-md">Capire le fondamenta matematiche per trasformare la fortuna in una scelta consapevole.</p>
      </header>

      {/* Main Grid: Educational Concepts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Concept 1: Combinatorics */}
        <section className="glass-card p-8 rounded-[2.5rem] border-white/5 space-y-6 group">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
            <Binary className="w-6 h-6" />
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-black text-white uppercase tracking-widest font-luxury">Il Calcolo Combinatorio</h3>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              Nel SuperEnalotto, estraiamo 6 numeri da 90. La formula è la combinazione semplice: 
              <span className="block my-3 p-3 bg-black/40 rounded-xl font-mono text-amber-500 text-center border border-white/5">
                C(90, 6) = 622.614.630
              </span>
              Esistono oltre 622 milioni di combinazioni possibili. Ognuna ha la stessa identica probabilità di uscita.
            </p>
          </div>
        </section>

        {/* Concept 2: Law of Independent Events */}
        <section className="glass-card p-8 rounded-[2.5rem] border-white/5 space-y-6 group">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
            <Sigma className="w-6 h-6" />
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-black text-white uppercase tracking-widest font-luxury">Eventi Indipendenti</h3>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              L'urna non ha memoria. Il fatto che il numero 12 sia uscito ieri non cambia minimamente la sua probabilità di uscire oggi. 
              Ogni estrazione è un evento <span className="text-blue-400 font-black">"stocasticamente indipendente"</span>.
            </p>
          </div>
        </section>

        {/* Concept 3: Gambler's Fallacy */}
        <section className="glass-card p-8 rounded-[2.5rem] border-white/5 space-y-6 group border-red-500/10">
          <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-black text-white uppercase tracking-widest font-luxury">Il Mito del Ritardatario</h3>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              La "Gambler's Fallacy" (Fallacia dello scommettitore) è credere che un evento sia "dovuto" solo perché non accade da molto tempo. 
              In matematica, un numero con 100 turni di ritardo ha <span className="text-red-400 font-bold underline">esattamente</span> la stessa probabilità di un numero uscito il turno precedente.
            </p>
          </div>
        </section>
      </div>

      {/* Visual Probability Scale */}
      <section className="glass-card p-10 rounded-[3rem] border-white/5 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-12 opacity-5">
            <Target className="w-64 h-64 text-amber-500" />
        </div>
        <div className="relative z-10 space-y-8">
            <div className="flex items-center gap-4">
                <Scale className="w-8 h-8 text-amber-500" />
                <h3 className="text-2xl font-black text-white font-luxury">Scala delle Probabilità</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Punti 3', odds: '1 su 327', difficulty: 'Possibile' },
                    { label: 'Punti 4', odds: '1 su 11.907', difficulty: 'Raro' },
                    { label: 'Punti 5', odds: '1 su 1.250.230', difficulty: 'Estremo' },
                    { label: 'Punti 6', odds: '1 su 622.614.630', difficulty: 'Impossibile' },
                ].map((item) => (
                    <div key={item.label} className="bg-black/40 border border-white/5 p-6 rounded-[2rem] space-y-3 hover:border-amber-500/30 transition-all">
                        <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{item.label}</div>
                        <div className="text-xl font-black text-white">{item.odds}</div>
                        <div className="text-[9px] font-black py-1 px-3 rounded-full bg-white/5 inline-block text-amber-500 uppercase tracking-widest">{item.difficulty}</div>
                    </div>
                ))}
            </div>

            <div className="p-6 bg-amber-500/5 rounded-2xl border border-amber-500/10">
                <p className="text-xs text-slate-400 italic leading-relaxed text-center">
                    "Per avere un'idea, 1 su 622 milioni equivale a scegliere un granello di sabbia specifico in un contenitore lungo 100 metri, largo 10 metri e profondo un metro."
                </p>
            </div>
        </div>
      </section>

      {/* FAQ / Myths Section */}
      <section className="space-y-6">
        <h3 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-3">
          <HelpCircle className="w-5 h-5 text-amber-500" /> Domande Frequenti PRO
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { q: "C'è un sistema per vincere al 100%?", a: "Matematicamente NO. Qualunque sistema che promette vincite sicure è una truffa. Il gioco è governato dal caso." },
            { q: "L'AI può davvero prevedere i numeri?", a: "L'AI analizza pattern e frequenze storiche per suggerire combinazioni 'armoniose', ma non può conoscere il futuro perché ogni estrazione è casuale." },
            { q: "È meglio giocare sempre gli stessi numeri?", a: "Dal punto di vista della probabilità è identico. Cambiare numeri ogni volta o tenerli fissi non altera la chance di 1 su 622 milioni." },
            { q: "La somma dei numeri conta?", a: "Statisticamente, la maggior parte delle sestine vincenti ha una somma compresa tra 180 e 360 (distribuzione gaussiana)." }
          ].map((faq, i) => (
            <div key={i} className="glass-card p-6 rounded-3xl border-white/5 hover:bg-white/5 transition-all">
              <div className="text-amber-500 font-black text-xs uppercase tracking-widest mb-2 flex items-center justify-between">
                FAQ #{i+1}
                <ChevronRight className="w-4 h-4 opacity-30" />
              </div>
              <h4 className="text-sm font-bold text-white mb-2">{faq.q}</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final Disclaimer Card */}
      <div className="p-12 rounded-[3rem] bg-gradient-to-br from-amber-500/20 to-transparent border border-amber-500/10 text-center space-y-4">
        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
        <h3 className="text-2xl font-black text-white font-luxury">Ricorda Sempre</h3>
        <p className="text-sm text-slate-400 max-w-xl mx-auto leading-relaxed font-medium italic">
          "La matematica non è un'opinione, ma la fortuna è cieca. L'unico modo per non perdere al gioco è non giocare, o farlo con l'unica consapevolezza che si tratta di un divertimento, non di un investimento."
        </p>
      </div>
    </div>
  );
};

const AlertTriangle: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
);

export default Education;
