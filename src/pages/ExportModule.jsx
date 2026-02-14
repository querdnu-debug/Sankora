import React, { useState } from 'react';
import {
  FileText, Presentation, Download, CheckCircle2,
  ChevronRight, Bell, Share2, Lock, LayoutDashboard,
  GraduationCap, BookOpen, BarChart3, Edit3, Quote, X, Settings
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { motion } from 'framer-motion';

const ExportModule = () => {
  const [selectedFormat, setSelectedFormat] = useState('pdf');

  return (
    <div className="flex h-screen bg-background-dark text-gray-200 overflow-hidden font-lexend">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 ml-64 flex flex-col h-full overflow-hidden bg-[#F8F6F6] dark:bg-background-dark relative">
        {/* Navigation Bar */}
        <nav className="w-full border-b border-gray-200 dark:border-white/10 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-50 px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold dark:text-white">Sankora</h1>
              <div className="hidden md:flex items-center ml-10 space-x-2 text-sm text-gray-400 font-medium">
                <span>Recherche</span>
                <ChevronRight size={14} />
                <span>Rédaction</span>
                <ChevronRight size={14} />
                <span className="text-primary bg-primary/10 px-2 py-1 rounded">Export</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-400 hover:text-primary transition-colors">
                <Bell size={20} />
              </button>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-orange-400 ring-2 ring-white/10"></div>
            </div>
          </div>
        </nav>

        {/* Export Content */}
        <div className="flex-1 overflow-y-auto p-8 lg:p-12 relative">
          {/* Abstract Decorations */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

          <div className="max-w-6xl mx-auto z-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Formats & Options */}
            <div className="lg:col-span-8 space-y-10">
              <div>
                <h2 className="text-4xl font-bold mb-4 dark:text-white font-serif">Exporter la Thèse Finale</h2>
                <p className="text-lg text-gray-500 leading-relaxed">Choisissez votre format préféré pour générer le document téléchargeable. Tous les formats sont optimisés selon les standards académiques.</p>
              </div>

              {/* Format Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { id: 'pdf', title: 'Adobe PDF', icon: <FileText className="text-red-500" />, desc: 'Idéal pour l\'impression et la soumission finale.', color: 'bg-red-50 dark:bg-red-500/10' },
                  { id: 'word', title: 'Word Doc', icon: <FileText className="text-blue-500" />, desc: 'Format éditable. Parfait pour les dernières retouches.', color: 'bg-blue-50 dark:bg-blue-500/10' },
                  { id: 'slides', title: 'Présentation', icon: <Presentation className="text-orange-500" />, desc: 'Slides générés automatiquement pour votre soutenance.', color: 'bg-orange-50 dark:bg-orange-500/10' }
                ].map((format) => (
                  <div
                    key={format.id}
                    onClick={() => setSelectedFormat(format.id)}
                    className={`relative cursor-pointer rounded-2xl p-6 border-2 transition-all transform hover:-translate-y-1 ${selectedFormat === format.id
                        ? 'border-primary bg-white dark:bg-surface-dark shadow-xl'
                        : 'border-transparent bg-white dark:bg-surface-dark/50'
                      }`}
                  >
                    {selectedFormat === format.id && (
                      <div className="absolute top-4 right-4 text-primary">
                        <CheckCircle2 size={24} />
                      </div>
                    )}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${format.color}`}>
                      {format.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-2 dark:text-white">{format.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{format.desc}</p>
                  </div>
                ))}
              </div>

              {/* Options */}
              <div className="bg-white dark:bg-surface-dark rounded-2xl p-8 border border-gray-100 dark:border-white/5 space-y-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Options d'Exportation</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { label: "Inclure la Bibliographie", checked: true },
                    { label: "Table des Matières", checked: true },
                    { label: "Page de Couverture Standard", checked: false },
                    { label: "Compresser les Images", checked: false }
                  ].map((opt, i) => (
                    <label key={i} className="flex items-center gap-3 cursor-pointer group">
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${opt.checked ? 'bg-primary border-primary' : 'border-gray-300 dark:border-gray-700'}`}>
                        {opt.checked && <CheckCircle2 size={12} className="text-white" />}
                      </div>
                      <span className="text-gray-600 dark:text-gray-300 font-medium group-hover:text-primary transition-colors">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Preview & CTA */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-white dark:bg-surface-dark rounded-3xl p-2 shadow-2xl border border-gray-100 dark:border-white/5 relative group">
                <div className="aspect-[1/1.4] bg-gray-50 dark:bg-black/20 rounded-2xl overflow-hidden p-6 scale-95 origin-top transition-transform group-hover:scale-100">
                  {/* Visual Document Placeholder */}
                  <div className="h-4 w-3/4 bg-gray-200 dark:bg-white/10 rounded mb-6" />
                  <div className="space-y-3">
                    <div className="h-2 w-full bg-gray-100 dark:bg-white/5 rounded" />
                    <div className="h-2 w-full bg-gray-100 dark:bg-white/5 rounded" />
                    <div className="h-2 w-4/5 bg-gray-100 dark:bg-white/5 rounded" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-8">
                    <div className="h-20 bg-primary/10 rounded-xl" />
                    <div className="h-20 bg-gray-100 dark:bg-white/5 rounded-xl" />
                  </div>
                  <div className="space-y-3 mt-8">
                    <div className="h-2 w-full bg-gray-100 dark:bg-white/5 rounded" />
                    <div className="h-2 w-4/5 bg-gray-100 dark:bg-white/5 rounded" />
                  </div>
                </div>

                <div className="absolute inset-0 bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-3xl">
                  <button className="bg-white text-black px-6 py-2 rounded-full font-bold text-sm shadow-xl">Aperçu Complet</button>
                </div>
              </div>

              <div className="space-y-4">
                <button className="w-full py-5 bg-primary hover:bg-primary-hover text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3">
                  <Download size={22} />
                  Générer le document
                </button>
                <div className="flex items-center justify-center gap-2 text-xs text-gray-500 font-medium italic">
                  <Lock size={12} />
                  Temps estimé : ~15 secondes
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <footer className="p-6 text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest space-x-4 opacity-50">
          <span>Encryption SSL Sécurisée</span>
          <span>•</span>
          <span>Sankora AI © 2026</span>
        </footer>
      </main>
    </div>
  );
};

export default ExportModule;
