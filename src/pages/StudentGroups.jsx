import React, { useState } from 'react';
import {
  Users, Search, Plus, MoreVertical, School,
  History, Clock, FileText, MessageSquare,
  ChevronRight, LayoutDashboard, Palette, Settings,
  LogOut, Filter, SortAsc
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { motion } from 'framer-motion';

const StudentGroups = () => {
  const [activeTab, setActiveTab] = useState('All Groups');

  const groups = [
    {
      id: 1,
      title: "Master 2 Sociologie",
      semester: "Fall Semester 2026",
      members: 24,
      project: "Développement urbain dans les zones post-industrielles",
      updated: "Il y a 2h",
      active: true,
      icon: <School className="text-primary" size={24} />
    },
    {
      id: 2,
      title: "Licence 3 Histoire",
      semester: "Spring Semester 2026",
      members: 115,
      focus: "Histoire européenne moderne",
      updated: "Hier",
      icon: <History className="text-blue-500" size={24} />
    },
    {
      id: 3,
      title: "Lab Recherche - Ethique IA",
      semester: "Groupe de Soutien Thèse",
      members: 8,
      nextDeadline: "Brouillon Cadre Éthique - 20 Nov",
      updated: "Il y a 3h",
      icon: <Palette className="text-purple-500" size={24} />
    }
  ];

  return (
    <div className="flex h-screen bg-background-dark text-gray-200 overflow-hidden font-lexend">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 ml-64 flex flex-col h-full overflow-hidden bg-[#F5F2EB] dark:bg-[#1c120e] relative">
        {/* Top Header */}
        <header className="h-20 bg-white/80 dark:bg-[#1c120e]/80 backdrop-blur-md sticky top-0 z-50 px-8 flex items-center justify-between border-b border-primary/5">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-lexend">Groupes d'Étudiants</h1>
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-bold">12</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex relative group">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
              <input
                className="pl-10 pr-4 py-2 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-sm w-64 focus:ring-2 focus:ring-primary focus:outline-none text-gray-700 dark:text-white"
                placeholder="Rechercher une cohorte..."
                type="text"
              />
            </div>
            <button className="bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-primary/20 flex items-center gap-2 transform active:scale-95 transition-all">
              <Plus size={18} />
              Nouveau Groupe
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 lg:p-12 custom-scrollbar">
          <div className="max-w-7xl mx-auto space-y-10">

            {/* Filters Row */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
                {['All Groups', 'Active Semester', 'Archived', 'Thesis Only'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-5 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${activeTab === tab
                        ? 'bg-primary text-white shadow-md'
                        : 'bg-white dark:bg-white/5 text-gray-500 hover:text-primary border border-gray-200 dark:border-white/10'
                      }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                <SortAsc size={16} />
                <span>Trier par : Dernière Activité</span>
              </div>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {groups.map((group) => (
                <motion.div
                  key={group.id}
                  whileHover={{ y: -5 }}
                  className={`relative group bg-white dark:bg-[#2a1f1b] rounded-2xl p-8 border-2 transition-all shadow-soft ${group.active ? 'border-primary' : 'border-transparent hover:border-primary/30'
                    }`}
                >
                  <div className="absolute top-6 right-6">
                    <button className="text-gray-300 hover:text-primary transition-colors">
                      <MoreVertical size={20} />
                    </button>
                  </div>

                  <div className="flex items-start gap-5 mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      {group.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white font-lexend">{group.title}</h3>
                        {group.active && <span className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></span>}
                      </div>
                      <p className="text-xs text-gray-400 font-medium">{group.semester}</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Membres</span>
                      <div className="flex -space-x-3 items-center">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-[#2a1f1b] bg-gray-200"></div>
                        ))}
                        <span className="w-8 h-8 rounded-full border-2 border-white dark:border-[#2a1f1b] bg-primary/10 text-[10px] flex items-center justify-center text-primary font-bold">
                          +{group.members - 3}
                        </span>
                      </div>
                    </div>

                    <div className="bg-primary/5 dark:bg-primary/10 rounded-xl p-4 border border-primary/10">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5">Focus Actuel</p>
                      <p className="text-sm font-bold text-gray-800 dark:text-gray-200 leading-snug">
                        {group.project || group.focus || group.nextDeadline}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                        <Clock size={12} />
                        Mis à jour {group.updated}
                      </div>
                      <button className="text-primary font-bold text-xs hover:underline flex items-center gap-1">
                        Voir Dashboard <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Add New Card */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="group flex flex-col items-center justify-center bg-transparent rounded-2xl p-8 border-2 border-dashed border-gray-300 dark:border-gray-700 hover:border-primary/50 hover:bg-white dark:hover:bg-white/5 transition-all min-h-[300px]"
              >
                <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-white/5 group-hover:bg-primary/10 flex items-center justify-center mb-6 transition-colors">
                  <Plus size={32} className="text-gray-400 group-hover:text-primary" />
                </div>
                <h3 className="font-bold text-lg text-gray-500 dark:text-gray-400 group-hover:text-primary">Créer une Cohorte</h3>
                <p className="text-xs text-gray-400 mt-2 text-center max-w-[200px] font-medium leading-relaxed">Initiez un nouveau groupe pour la collaboration ou la gestion de classe.</p>
              </motion.button>
            </div>

            {/* Recent Collaborations Area */}
            <div className="pt-12">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-8 font-lexend">Collaborations Récentes</h2>
              <div className="bg-white dark:bg-[#2a1f1b] rounded-3xl shadow-soft border border-gray-100 dark:border-white/10 overflow-hidden">
                <div className="divide-y divide-gray-100 dark:divide-white/5">
                  {[
                    { title: "Brouillon Thèse v2.pdf", sub: "Ajouté dans Master 2 Sociologie", time: "Il y a 2h", icon: <FileText className="text-blue-500" />, author: "Sarah J. + 2 autres" },
                    { title: "Discussion: Section Méthodologie", sub: "Nouveau commentaire dans Lab Recherche", time: "Il y a 5h", icon: <MessageSquare className="text-purple-500" />, author: "12 nouvelles réponses" }
                  ].map((item, i) => (
                    <div key={i} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer group">
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                          {item.icon}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 dark:text-white text-sm">{item.title}</h4>
                          <p className="text-xs text-gray-500 font-medium">
                            {item.sub.split(' dans ')[0]} dans <span className="text-primary font-bold">{item.sub.split(' dans ')[1]}</span>
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-8 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                        <span>{item.author}</span>
                        <span>{item.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentGroups;
