import React, { useState } from 'react';
import {
  Send, Paperclip, Mic, Search, MoreVertical,
  CheckCheck, Smile, Image as ImageIcon, FileText,
  Download, ZoomIn, Bell, ChevronLeft, Bold, Italic,
  Underline, Quote, Sparkles, GraduationCap
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { motion, AnimatePresence } from 'framer-motion';

const Messaging = () => {
  const [activeChat, setActiveChat] = useState(1);
  const [message, setMessage] = useState('');

  const chats = [
    {
      id: 1,
      name: "Dr. Sarah Jensen",
      role: "Superviseur de Thèse",
      lastMsg: "J'ai examiné votre section méthodologie...",
      time: "Maintenant",
      online: true,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUqLAstGldzqNVD0ZOCVTiWT7DPjI9hr_krF4uPINcVSybNbtgbx32Hw8QY6l3N8m6f3v196pXTy90Q8JWERb1UDXxPaBTAxN_iKtm-rY6sedad16iN_0OvQiBEbyi3vwyg4kWkkU2aS5hbHu0NANXLk8CEGQlrUoqb4wwZCSlVjBfrmzwSBavN8KfmsQRqIKRKkcstNJE0XrvwduJK674g3N47eFN6zvAIjz9NgFxp9YQ2P3lV_GuJbEZQmK2B8JopQmK7r0sEa8"
    },
    {
      id: 2,
      name: "IA Citation Bot",
      role: "Assistant IA",
      lastMsg: "Formatage APA 7ème édition terminé.",
      time: "2h",
      online: false,
      isBot: true
    },
    {
      id: 3,
      name: "Marcus Chen",
      role: "Doctorant",
      lastMsg: "Peux-tu partager le jeu de données ?",
      time: "Hier",
      online: false,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCrfxMz-aZlShN56xo06OY-TVsWYzHbpXtumv3jODOtMt7BqIz3t-vu4sUncNM5vwbOnjHXOoShaYeabWYHsolMchJq3lGAmKT2Hb0TKn94bVCem1i0cT11VXTYS4zLL2-afFtTbNckSRfEyBQ1visTREwPumg5onKMntMy3PNEPyOz_k_fuuPQgTrXlws6-_i_BHALfZgyPjTXZlN3Qcv_lcqAxFgYpvIApAEPNBg0DU-YrHLXiWUkVZJ6Wmw0Fk3sLudeQBAUeH8"
    }
  ];

  return (
    <div className="flex h-screen bg-background-dark text-gray-200 overflow-hidden font-lexend">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Container */}
      <main className="flex-1 ml-64 flex flex-col h-full overflow-hidden relative">

        {/* Top Header - Deep Black Style */}
        <header className="bg-[#0F0A08] border-b border-primary/20 h-16 shrink-0 flex items-center justify-between px-8 z-20 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="bg-primary/20 p-2 rounded-lg text-primary">
              <GraduationCap size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white font-lexend">
              Sankora <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] ml-3 bg-white/5 px-2 py-1 rounded">Suite Académique</span>
            </h1>
          </div>

          <div className="flex items-center gap-6">
            <nav className="hidden lg:flex items-center gap-8 text-sm font-bold text-gray-500">
              <span className="hover:text-primary transition-colors cursor-pointer">Tableau de bord</span>
              <span className="text-white border-b-2 border-primary pb-1 cursor-pointer">Messages</span>
              <span className="hover:text-primary transition-colors cursor-pointer">Outils Thèse</span>
            </nav>
            <div className="flex items-center gap-4 border-l border-white/10 pl-6 ml-2">
              <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-[#0F0A08]"></span>
              </button>
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary to-orange-800 p-[2px] cursor-pointer">
                <div className="w-full h-full rounded-full bg-black"></div>
              </div>
            </div>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Chat Sidebar */}
          <aside className="w-80 bg-[#1E1815] border-r border-white/5 flex flex-col shrink-0">
            <div className="p-5 space-y-5 border-b border-white/5">
              <div className="relative group">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" />
                <input
                  type="text"
                  placeholder="Rechercher une discussion..."
                  className="w-full bg-white/5 border border-white/10 text-white text-xs rounded-xl pl-10 pr-4 py-2.5 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {['Tous', 'Thèse', 'Analyse', 'Groupes'].map((filter, i) => (
                  <button key={i} className={`text-[10px] font-bold px-4 py-1.5 rounded-full whitespace-nowrap transition-all ${i === 0 ? 'bg-primary/20 text-primary border border-primary/30' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}>
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto py-3 custom-scrollbar">
              {chats.map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => setActiveChat(chat.id)}
                  className={`px-4 py-3 mx-2 rounded-2xl cursor-pointer transition-all mb-1 group ${activeChat === chat.id ? 'bg-white/10 shadow-lg border-l-4 border-primary' : 'hover:bg-white/5'}`}
                >
                  <div className="flex gap-4">
                    <div className="relative shrink-0">
                      {chat.isBot ? (
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                          <Sparkles size={20} />
                        </div>
                      ) : (
                        <img src={chat.avatar} className="w-12 h-12 rounded-xl object-cover group-hover:scale-105 transition-transform" />
                      )}
                      {chat.online && <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-[#1E1815] rounded-full"></span>}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className={`text-sm font-bold truncate ${activeChat === chat.id ? 'text-white' : 'text-gray-300'}`}>{chat.name}</h4>
                        <span className="text-[10px] text-gray-500 font-bold whitespace-nowrap">{chat.time}</span>
                      </div>
                      <p className={`text-xs truncate ${activeChat === chat.id ? 'text-gray-300' : 'text-gray-500'}`}>{chat.lastMsg}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-black/20 border-t border-white/5">
              <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                Système Opérationnel
              </div>
            </div>
          </aside>

          {/* Active Chat Section - Paper Style */}
          <section className="flex-1 flex flex-col bg-[#FFFFFF] dark:bg-white relative">
            {/* Header */}
            <div className="h-16 border-b border-gray-100 flex items-center justify-between px-8 bg-white/90 backdrop-blur-md z-10 sticky top-0 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img src={chats[0].avatar} className="w-10 h-10 rounded-xl object-cover shadow-md" />
                  <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></span>
                </div>
                <div>
                  <h2 className="text-gray-900 font-bold text-base leading-tight">Dr. Sarah Jensen</h2>
                  <p className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Superviseur de Recherche • En ligne</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="p-2 text-gray-400 hover:text-primary transition-colors rounded-xl hover:bg-gray-50">
                  <Search size={20} />
                </button>
                <button className="p-2 text-gray-400 hover:text-primary transition-colors rounded-xl hover:bg-gray-50">
                  <MoreVertical size={20} />
                </button>
              </div>
            </div>

            {/* Content Swiper */}
            <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed opacity-95">
              <div className="flex justify-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 bg-gray-100 px-4 py-1.5 rounded-full">Aujourd'hui, 24 Octobre 2026</span>
              </div>

              {/* Recipient Message */}
              <div className="flex gap-5 max-w-3xl">
                <img src={chats[0].avatar} className="w-9 h-9 rounded-xl object-cover mt-2 shadow-md" />
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-gray-900">Dr. Sarah Jensen</span>
                    <span className="text-[10px] text-gray-400 font-bold">10:42 AM</span>
                  </div>
                  <div className="bg-white border border-gray-100 p-5 rounded-3xl rounded-tl-none shadow-sm text-gray-700 leading-relaxed text-sm ring-1 ring-gray-100">
                    Bonjour ! J'ai eu l'occasion d'analyser en profondeur votre section méthodologie pour le brouillon de votre thèse.
                  </div>
                  <div className="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm flex items-center gap-4 hover:border-primary/40 transition-all cursor-pointer group">
                    <div className="bg-red-50 text-red-500 p-2.5 rounded-xl group-hover:bg-red-100 transition-colors">
                      <FileText size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-900 text-xs">Examen_Methodologie_v2.pdf</p>
                      <p className="text-[10px] text-gray-400 font-medium">2.4 Mo • Annotations incluses</p>
                    </div>
                    <Download size={18} className="text-gray-300 group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </div>

              {/* Sender Message */}
              <div className="flex flex-row-reverse gap-5 max-w-3xl ml-auto">
                <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white mt-2 shadow-xl shadow-primary/20 font-bold">JD</div>
                <div className="space-y-2 flex flex-col items-end">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-gray-400 font-bold">10:45 AM</span>
                    <span className="text-xs font-bold text-gray-900">Vous</span>
                  </div>
                  <div className="bg-[#EBE5DE] p-5 rounded-3xl rounded-tr-none text-gray-800 leading-relaxed text-sm shadow-sm max-w-xl">
                    Merci pour ce retour, Sarah ! Je pense avoir inséré une version plus ancienne des critères dans la section 3.4. Je vais rectifier cela immédiatement.
                  </div>
                  <div className="flex items-center gap-1.5 text-primary">
                    <span className="text-[10px] font-bold uppercase tracking-widest">Lu</span>
                    <CheckCheck size={14} />
                  </div>
                </div>
              </div>

              {/* Recipient Message with Image */}
              <div className="flex gap-5 max-w-3xl">
                <img src={chats[0].avatar} className="w-9 h-9 rounded-xl object-cover mt-2 shadow-md" />
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-gray-900">Dr. Sarah Jensen</span>
                    <span className="text-[10px] text-gray-400 font-bold">10:48 AM</span>
                  </div>
                  <div className="bg-white border border-gray-100 p-5 rounded-3xl rounded-tl-none shadow-sm text-gray-700 leading-relaxed text-sm ring-1 ring-gray-100">
                    C'est noté. Pour l'approche par théorisation ancrée, je suggérerais d'ajouter un diagramme pour visualiser le flux de codage.
                    <div className="mt-4 relative rounded-2xl overflow-hidden border border-gray-100 group cursor-pointer aspect-video">
                      <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors z-10 flex items-center justify-center">
                        <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-all transform scale-90 group-hover:scale-100" />
                      </div>
                      <div className="h-full w-full bg-gray-50 flex items-center justify-center text-gray-300">
                        <ImageIcon size={48} strokeWidth={1} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Input Form */}
            <div className="p-8 bg-white border-t border-gray-100 flex flex-col gap-4">
              <div className="max-w-4xl mx-auto w-full">
                <div className="bg-gray-50 border border-gray-200 rounded-3xl p-3 focus-within:ring-2 focus-within:ring-primary/10 focus-within:border-primary/50 transition-all">
                  <div className="flex items-center gap-2 px-3 pb-3 border-b border-gray-200/50 mb-3">
                    <button className="p-1.5 text-gray-400 hover:text-gray-900 transition-all rounded-lg hover:bg-white"><Bold size={16} /></button>
                    <button className="p-1.5 text-gray-400 hover:text-gray-900 transition-all rounded-lg hover:bg-white"><Italic size={16} /></button>
                    <button className="p-1.5 text-gray-400 hover:text-gray-900 transition-all rounded-lg hover:bg-white"><Underline size={16} /></button>
                    <div className="w-px h-4 bg-gray-200 mx-2"></div>
                    <button className="p-1.5 text-gray-400 hover:text-gray-900 transition-all rounded-lg hover:bg-white flex items-center gap-1.5 text-[10px] font-bold">
                      <Quote size={14} /> CITATION
                    </button>
                  </div>
                  <div className="flex items-end gap-3 px-2">
                    <button className="p-2 text-gray-400 hover:text-primary transition-all rounded-xl hover:bg-white mb-1"><Paperclip size={20} /></button>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Posez une question de recherche ou répondez ici..."
                      className="flex-1 bg-transparent border-none text-gray-800 placeholder-gray-400 text-sm focus:ring-0 resize-none py-2 min-h-[44px]"
                      rows={1}
                    />
                    <div className="flex gap-2 mb-1">
                      <button className="p-2 text-gray-400 hover:text-primary transition-all rounded-xl hover:bg-white"><Mic size={20} /></button>
                      <button className="w-11 h-11 bg-primary hover:bg-primary-hover text-white rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center transform active:scale-95 transition-all">
                        <Send size={20} className="ml-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
                <p className="text-center text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-3">
                  <span className="bg-gray-100 px-1.5 py-0.5 rounded mr-1">Entrée</span> pour envoyer, <span className="bg-gray-100 px-1.5 py-0.5 rounded ml-1 mr-1">Maj + Entrée</span> pour nouvelle ligne
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Messaging;
