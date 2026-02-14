import React, { useState } from 'react';
import {
  Settings as SettingsIcon, Languages, Palette, User,
  History, CheckCircle2, Moon, Sun, Monitor,
  Save, X, Info
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { motion } from 'framer-motion';

const Settings = () => {
  const [language, setLanguage] = useState('fr');
  const [theme, setTheme] = useState('light');
  const [contrast, setContrast] = useState(false);

  return (
    <div className="flex h-screen bg-background-dark text-gray-200 overflow-hidden font-lexend">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 ml-64 flex flex-col h-full overflow-y-auto bg-[#F3EEE8] dark:bg-background-dark relative custom-scrollbar pb-24">
        {/* Decorative element */}
        <div className="absolute top-0 right-0 w-1/3 h-64 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>

        {/* Header */}
        <header className="px-8 py-8 flex items-end justify-between z-10">
          <div>
            <nav className="flex text-sm text-gray-500 mb-2 font-medium">
              <span className="hover:text-primary cursor-pointer">Compte</span>
              <span className="mx-2">/</span>
              <span className="text-gray-900 dark:text-white">Préférences</span>
            </nav>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-lexend">Paramètres</h1>
            <p className="mt-2 text-gray-500 max-w-2xl">Gérez vos préférences de langue et les paramètres du thème visuel.</p>
          </div>

          <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-800 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 hover:shadow-md transition-all">
            <History size={16} />
            Audit Log
          </button>
        </header>

        {/* Content Area */}
        <div className="px-8 pb-12 max-w-5xl mx-auto w-full space-y-8 relative z-10">

          {/* Language Section */}
          <section className="bg-white dark:bg-surface-dark rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="p-8 border-b border-gray-100 dark:border-gray-800">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Languages className="text-primary" size={20} />
                Préférences de langue
              </h2>
              <p className="mt-1 text-sm text-gray-500">Sélectionnez la langue de l'interface et des rapports générés.</p>
            </div>

            <div className="p-8 space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { id: 'fr', label: 'Français (France)', sub: 'Recommandé pour votre région' },
                  { id: 'en', label: 'English (US)', sub: 'Standard International' }
                ].map((lang) => (
                  <label
                    key={lang.id}
                    className={`relative flex cursor-pointer rounded-2xl border-2 p-5 shadow-sm transition-all ${language === lang.id
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-100 dark:border-gray-800 hover:border-primary/50'
                      }`}
                  >
                    <input
                      type="radio"
                      name="language"
                      className="sr-only"
                      checked={language === lang.id}
                      onChange={() => setLanguage(lang.id)}
                    />
                    <div className="flex flex-1 flex-col">
                      <span className="block text-sm font-bold text-gray-900 dark:text-white">{lang.label}</span>
                      <span className="mt-1 text-xs text-gray-500">{lang.sub}</span>
                    </div>
                    {language === lang.id && <CheckCircle2 className="text-primary" size={20} />}
                  </label>
                ))}
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-orange-50 dark:bg-primary/5 text-orange-800 dark:text-primary text-sm border border-orange-100 dark:border-primary/20">
                <Info size={18} className="shrink-0" />
                <p>Note: Changer de langue rafraîchira votre session actuelle. La langue du contenu de la thèse est gérée indépendamment au sein de chaque projet.</p>
              </div>
            </div>
          </section>

          {/* Theme Section */}
          <section className="bg-white dark:bg-surface-dark rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="p-8 border-b border-gray-100 dark:border-gray-800">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Palette className="text-primary" size={20} />
                Thème Visuel
              </h2>
              <p className="mt-1 text-sm text-gray-500">Personnalisez l'apparence de votre espace de travail.</p>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {/* Light Theme */}
                <ThemeCard
                  active={theme === 'light'}
                  onClick={() => setTheme('light')}
                  title="Clair (Sand)"
                  desc="Arrière-plan chaud et doux"
                  color="bg-[#F3EEE8]"
                  icon={<Sun size={24} />}
                />
                {/* Dark Theme */}
                <ThemeCard
                  active={theme === 'dark'}
                  onClick={() => setTheme('dark')}
                  title="Sombre (Deep)"
                  desc="Tons terreux et sombres"
                  color="bg-[#221510]"
                  icon={<Moon size={24} />}
                />
                {/* System */}
                <ThemeCard
                  active={theme === 'system'}
                  onClick={() => setTheme('system')}
                  title="Système"
                  desc="Suit les réglages de l'OS"
                  color="bg-gradient-to-br from-[#F3EEE8] to-[#221510]"
                  icon={<Monitor size={24} />}
                />
              </div>

              <div className="mt-10 pt-8 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    onClick={() => setContrast(!contrast)}
                    className={`relative w-12 h-6 rounded-full cursor-pointer transition-colors ${contrast ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-800'}`}
                  >
                    <motion.div
                      animate={{ x: contrast ? 24 : 4 }}
                      className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Mode contraste élevé</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Sticky Footer Action */}
        <div className="fixed bottom-0 left-64 right-0 bg-white/80 dark:bg-background-dark/90 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 p-6 z-20">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <span className="text-sm text-gray-500 font-medium">Dernière sauvegarde : à l'instant</span>
            <div className="flex items-center gap-4">
              <button className="px-6 py-2.5 rounded-xl text-sm font-bold text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
                Annuler
              </button>
              <button className="flex items-center gap-2 px-8 py-2.5 rounded-xl text-sm font-bold bg-primary hover:bg-primary-dark text-white shadow-xl shadow-primary/20 transition-all transform hover:-translate-y-0.5">
                <Save size={18} />
                Enregistrer les modifications
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const ThemeCard = ({ active, onClick, title, desc, color, icon }) => (
  <div onClick={onClick} className="cursor-pointer group">
    <div className={`aspect-video rounded-2xl border-2 mb-4 overflow-hidden relative transition-all ${active ? 'border-primary ring-2 ring-primary/20' : 'border-transparent group-hover:border-primary/30'
      } ${color}`}>
      <div className="absolute inset-0 flex items-center justify-center text-primary/20 group-hover:text-primary/40 transition-colors">
        {icon}
      </div>
      {active && (
        <div className="absolute top-3 right-3 w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-lg border-2 border-white dark:border-surface-dark">
          <CheckCircle2 size={12} className="text-white" />
        </div>
      )}
    </div>
    <h3 className="font-bold text-gray-900 dark:text-white text-sm">{title}</h3>
    <p className="text-xs text-gray-500 mt-1">{desc}</p>
  </div>
);

export default Settings;
