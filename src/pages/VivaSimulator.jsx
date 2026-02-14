import React, { useState, useEffect } from 'react';
import {
  School, Mic, Activity, Clock, X, RotateCcw,
  SkipForward, Lightbulb, CheckCircle2,
  Brain, Info, Volume2, LayoutDashboard, GraduationCap, BookOpen, BarChart3, Edit3, Quote
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { motion, AnimatePresence } from 'framer-motion';

const VivaSimulator = () => {
  const [timer, setTimer] = useState(863); // 14:23 in seconds
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(t => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex h-screen bg-background-dark text-gray-200 overflow-hidden font-lexend">
      {/* App Sidebar */}
      <Sidebar />

      {/* Main Simulation Area */}
      <main className="flex-1 ml-64 flex flex-col h-full overflow-hidden bg-[#221510] relative">
        {/* Header */}
        <header className="w-full bg-black/40 backdrop-blur-md border-b border-white/5 z-50 h-16 flex items-center justify-between px-6 lg:px-12 relative">
          <div className="flex items-center gap-4">
            <h1 className="text-white font-semibold tracking-wide text-lg">Soutenance Virtuelle</h1>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-medium">Simulation IA</p>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-[10px] text-primary font-bold tracking-wider uppercase">Durée de la Session</span>
            <span className="text-white font-mono text-xl tracking-widest">{formatTime(timer)}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-3 py-1 bg-surface-dark rounded border border-white/10 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-xs text-gray-300 font-medium">Recording On</span>
            </div>
            <button className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
              <X size={14} />
              Quitter
            </button>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Left Context Pane */}
          <aside className="hidden xl:flex flex-col w-80 bg-surface-dark/50 border-r border-white/5 p-6 overflow-y-auto">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-6 text-center">Contexte de la Thèse</h3>
            <div className="space-y-6">
              <div className="p-4 bg-background-dark/50 rounded-xl border border-white/5 shadow-inner">
                <span className="text-[10px] text-primary mb-1 block uppercase font-bold">Candidat</span>
                <h4 className="font-medium text-white mb-1">Sarah Jenkins</h4>
                <p className="text-xs text-gray-500">PhD en Macroéconomie</p>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] text-gray-500 uppercase tracking-wider block font-bold">Sujet Actuel</span>
                <h4 className="text-white font-medium leading-snug text-sm">
                  L'impact des monnaies numériques sur les marchés émergents après 2020.
                </h4>
              </div>

              <div className="space-y-4 pt-4">
                <span className="text-[10px] text-gray-500 uppercase tracking-wider block font-bold">Points Clés</span>
                {[
                  "Analyse de la volatilité des crypto-actifs.",
                  "Cadres réglementaires en Asie du Sud-Est.",
                  "Barrières socio-économiques à l'adoption."
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs text-gray-400">
                    <CheckCircle2 size={14} className="text-primary mt-0.5 shrink-0" />
                    <p>{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Interaction Zone */}
          <section className="flex-1 flex flex-col items-center justify-center p-6 lg:p-12 relative">
            {/* Background Decoration */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

            {/* Top Progress */}
            <div className="w-full max-w-2xl mb-12">
              <div className="flex justify-between items-end mb-3">
                <span className="text-sm font-medium text-primary">Défense de la Méthodologie</span>
                <span className="text-xs text-gray-500 font-bold">Question 3 / 10</span>
              </div>
              <div className="h-1.5 w-full bg-surface-dark rounded-full overflow-hidden flex">
                <div className="h-full bg-primary/40 w-[20%] border-r border-background-dark"></div>
                <div className="h-full bg-primary w-[10%] relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    animate={{ x: [-100, 200] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                </div>
              </div>
              <div className="flex justify-between mt-3 text-[10px] text-gray-600 uppercase tracking-widest font-bold">
                <span>Intro</span>
                <span className="text-primary">Méthodo</span>
                <span>Résultats</span>
                <span>Discussion</span>
                <span>Bilan</span>
              </div>
            </div>

            {/* Main Stage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-3xl bg-surface-dark rounded-3xl shadow-2xl border border-white/5 overflow-hidden flex flex-col min-h-[500px]"
            >
              <div className="flex-1 p-10 md:p-16 flex flex-col items-center justify-center text-center">
                {/* AI Avatar */}
                <div className="relative mb-10">
                  <motion.div
                    animate={isSpeaking ? { scale: [1, 1.05, 1] } : {}}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="w-24 h-24 rounded-full bg-background-dark border-2 border-primary/20 flex items-center justify-center relative z-10 shadow-2xl"
                  >
                    <Brain size={40} className="text-primary" />
                  </motion.div>

                  {/* Speaking Waves */}
                  <AnimatePresence>
                    {isSpeaking && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-0 flex items-center justify-center gap-1.5"
                      >
                        {[1, 2, 3, 4, 5, 6].map(i => (
                          <motion.div
                            key={i}
                            animate={{ height: ['20%', '80%', '20%'] }}
                            transition={{ repeat: Infinity, duration: 0.5 + Math.random(), ease: "easeInOut" }}
                            className="w-1.5 bg-primary/30 rounded-full"
                            style={{ height: '40%' }}
                          />
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Question Text */}
                <div className="space-y-4 max-w-xl mx-auto">
                  <p className="text-[10px] text-primary font-bold uppercase tracking-widest">Question de l'Examinateur</p>
                  <h2 className="text-2xl md:text-3xl font-semibold text-white leading-relaxed">
                    "Pouvez-vous détailler la méthodologie choisie pour le troisième chapitre ? Pourquoi avoir écarté l'approche qualitative au profit d'un modèle purement quantitatif ?"
                  </h2>
                </div>
              </div>

              {/* User Record Bar */}
              <div className="bg-black/20 p-8 border-t border-white/5">
                <div className="flex flex-col items-center gap-8">
                  {/* Waveform Placeholder */}
                  <div className="flex items-center gap-1.5 h-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => (
                      <div key={i} className="w-1.5 h-3 bg-gray-700 rounded-full" />
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center justify-between w-full max-w-md">
                    <button className="w-12 h-12 rounded-full border border-white/5 text-gray-500 hover:text-white hover:bg-white/5 flex items-center justify-center transition-all">
                      <RotateCcw size={20} />
                    </button>

                    <button
                      onMouseDown={() => setIsSpeaking(true)}
                      onMouseUp={() => setIsSpeaking(false)}
                      className="relative group"
                    >
                      <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl group-hover:bg-primary/40 transition-all"></div>
                      <div className="relative w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-xl shadow-primary/30 hover:scale-105 transition-transform cursor-pointer">
                        <Mic size={32} className="text-white" />
                      </div>
                    </button>

                    <button className="w-12 h-12 rounded-full border border-white/5 text-gray-500 hover:text-white hover:bg-white/5 flex items-center justify-center transition-all">
                      <SkipForward size={20} />
                    </button>
                  </div>

                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                    Maintenez le bouton Micro pour répondre
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Hint Trigger */}
            <button className="mt-8 flex items-center gap-2 text-gray-600 hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest opacity-50 hover:opacity-100">
              <Lightbulb size={16} />
              Besoin d'un indice ?
            </button>
          </section>

          {/* Right Live Feedback */}
          <aside className="hidden 2xl:flex flex-col w-80 bg-surface-dark/30 border-l border-white/5 p-8">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-8 text-center">Analyse en Direct</h3>

            <div className="space-y-10">
              <div>
                <div className="flex justify-between mb-3">
                  <span className="text-[10px] text-gray-500 uppercase font-bold">Confiance du Ton</span>
                  <span className="text-[10px] text-green-400 font-bold">EXCELLENT</span>
                </div>
                <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '85%' }} className="h-full bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-3">
                  <span className="text-[10px] text-gray-500 uppercase font-bold">Débit de Parole</span>
                  <span className="text-[10px] text-primary font-bold">UN PEU RAPIDE</span>
                </div>
                <div className="h-1.5 w-full bg-gray-800 rounded-full relative">
                  <div className="absolute left-1/2 -ml-1 top-0 h-full w-2 bg-white/20 rounded-full" />
                  <motion.div initial={{ left: '50%' }} animate={{ left: '75%' }} className="absolute -top-1 w-3.5 h-3.5 bg-primary rounded-full shadow-lg border-2 border-surface-dark" />
                </div>
              </div>

              <div className="pt-6 border-t border-white/5">
                <span className="text-[10px] text-gray-500 uppercase tracking-wider block mb-4 font-bold">Mots Clés Détectés</span>
                <div className="flex flex-wrap gap-2">
                  {["Régression", "Dataset", "Variables", "Signification"].map(tag => (
                    <span key={tag} className="px-2 py-1 bg-white/5 text-gray-400 text-[10px] rounded font-medium border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-auto bg-primary/10 border border-primary/20 rounded-2xl p-5">
                <div className="flex gap-3">
                  <Info size={18} className="text-primary shrink-0" />
                  <p className="text-[11px] text-gray-300 leading-relaxed font-medium">
                    <strong className="text-white block mb-1">Conseil:</strong>
                    Faites une pause de 2 secondes avant de répondre aux questions méthodologiques pour structurer vos arguments.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default VivaSimulator;
