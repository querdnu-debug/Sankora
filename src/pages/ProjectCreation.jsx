import React, { useState } from 'react';
import {
  ArrowRight, Search, Sparkles, ChevronDown, Languages,
  Settings, HelpCircle, Save, Home, BookOpen, PlusCircle
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { motion } from 'framer-motion';

const ProjectCreation = () => {
  const [formData, setFormData] = useState({
    subject: '',
    objectives: '',
    docType: 'Thèse de Doctorat',
    language: 'Français (FR)'
  });

  return (
    <div className="flex h-screen bg-background-dark text-gray-200 overflow-hidden font-lexend">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 ml-64 overflow-y-auto bg-[#F4F1EA] dark:bg-background-dark relative custom-scrollbar">
        {/* Decorative mask */}
        <div className="absolute top-0 right-0 w-1/3 h-96 bg-gradient-to-bl from-primary/5 to-transparent pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-6 py-12 lg:px-12 lg:py-16 relative z-10">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 font-medium">
            <Home size={14} />
            <span>/</span>
            <span>Projets</span>
            <span>/</span>
            <span className="text-primary font-bold">Création</span>
          </div>

          {/* Page Title */}
          <div className="mb-12">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-4">
              Lancer une nouvelle étude
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed">
              Définissez les paramètres de votre recherche académique. Notre IA vous assistera dans la structuration et l'analyse.
            </p>
          </div>

          <form className="space-y-12">
            {/* Step 1: Subject */}
            <div className="group">
              <label className="block text-xl font-serif font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-sans font-bold border border-primary/20">1</span>
                Sujet de recherche
              </label>
              <div className="relative group/input">
                <input
                  type="text"
                  className="w-full bg-white dark:bg-surface-dark text-gray-900 dark:text-white text-lg px-6 py-5 rounded-2xl border-0 ring-1 ring-gray-200 dark:ring-gray-700 shadow-soft focus:ring-2 focus:ring-primary focus:shadow-xl transition-all outline-none"
                  placeholder="Ex: L'impact de l'intelligence artificielle sur l'éducation secondaire en France..."
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
                <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-primary transition-colors" size={20} />
              </div>
              <p className="mt-3 text-sm text-gray-500 pl-1 italic">Soyez aussi précis que possible pour de meilleurs résultats.</p>
            </div>

            {/* Step 2: Objectives */}
            <div className="group">
              <label className="block text-xl font-serif font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-sans font-bold border border-primary/20">2</span>
                Objectifs principaux
              </label>
              <div className="relative group/input">
                <textarea
                  className="w-full bg-white dark:bg-surface-dark text-gray-900 dark:text-white text-lg px-6 py-5 rounded-2xl border-0 ring-1 ring-gray-200 dark:ring-gray-700 shadow-soft focus:ring-2 focus:ring-primary focus:shadow-xl transition-all outline-none min-h-[200px] resize-none"
                  placeholder="Décrivez les objectifs, la problématique ou les hypothèses que vous souhaitez explorer..."
                  value={formData.objectives}
                  onChange={(e) => setFormData({ ...formData, objectives: e.target.value })}
                />
                <div className="absolute bottom-4 right-4">
                  <button type="button" className="p-2.5 bg-gray-50 dark:bg-gray-800 text-gray-500 hover:text-primary rounded-xl transition-all border border-gray-100 dark:border-gray-700 shadow-sm">
                    <Sparkles size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Step 3: Selects */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              <div className="space-y-3">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Type de document</label>
                <div className="relative">
                  <select
                    className="w-full appearance-none bg-white dark:bg-surface-dark text-gray-900 dark:text-white px-5 py-4 rounded-xl border-0 ring-1 ring-gray-200 dark:ring-gray-700 focus:ring-2 focus:ring-primary shadow-soft cursor-pointer outline-none"
                    value={formData.docType}
                    onChange={(e) => setFormData({ ...formData, docType: e.target.value })}
                  >
                    <option>Thèse de Doctorat</option>
                    <option>Mémoire de Master</option>
                    <option>Article de Recherche</option>
                    <option>Revue de Littérature</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                </div>
              </div>

              <div className="space-y-3">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Langue de rédaction</label>
                <div className="relative">
                  <select
                    className="w-full appearance-none bg-white dark:bg-surface-dark text-gray-900 dark:text-white px-5 py-4 rounded-xl border-0 ring-1 ring-gray-200 dark:ring-gray-700 focus:ring-2 focus:ring-primary shadow-soft cursor-pointer outline-none"
                    value={formData.language}
                    onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                  >
                    <option>Français (FR)</option>
                    <option>English (UK)</option>
                    <option>English (US)</option>
                    <option>Español</option>
                  </select>
                  <Languages className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                </div>
              </div>
            </div>

            {/* Advanced Trigger */}
            <div className="pt-4">
              <button type="button" className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-primary transition-colors">
                <Settings size={18} />
                Afficher les options avancées (Sources, Méthodologie...)
              </button>
            </div>

            {/* Action Buttons */}
            <div className="pt-10 flex items-center justify-between border-t border-gray-200 dark:border-gray-800 mt-10">
              <button
                type="button"
                className="text-gray-500 hover:text-gray-900 dark:hover:text-white font-medium px-6 py-3 transition-colors flex items-center gap-2"
              >
                <Save size={18} />
                Sauvegarder en brouillon
              </button>
              <button
                type="submit"
                className="bg-primary hover:bg-primary-hover text-white text-lg font-bold px-10 py-4 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-primary/40 transform hover:-translate-y-0.5 transition-all flex items-center gap-3"
              >
                <span>Valider le projet</span>
                <ArrowRight size={20} />
              </button>
            </div>
          </form>
        </div>

        {/* Floating Help */}
        <div className="fixed bottom-8 right-8 hidden lg:block">
          <button className="bg-white dark:bg-surface-dark p-4 rounded-full shadow-2xl text-gray-400 hover:text-primary transition-all ring-1 ring-gray-100 dark:ring-gray-700">
            <HelpCircle size={24} />
          </button>
        </div>
      </main>
    </div>
  );
};

export default ProjectCreation;
