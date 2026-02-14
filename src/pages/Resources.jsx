import React from 'react';
import {
  Search, Bell, Moon, Sun, Filter, ArrowRight, Download,
  FileText, Database, Book, Folder, Plus, ChevronRight,
  Clock, Star, Lock, Eye, Globe
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { motion } from 'framer-motion';

const Resources = () => {
  const categories = [
    "All Resources", "Peer-Reviewed Journals", "Datasets",
    "Case Studies", "Theses"
  ];

  const resourceCards = [
    {
      title: "Quantum Computing in Finance",
      desc: "An in-depth analysis of how quantum algorithms are reshaping high-frequency trading and risk assessment models.",
      type: "PDF",
      typeColor: "text-red-500 bg-red-50 dark:bg-red-900/20",
      icon: <FileText size={20} />,
      stats: { time: "2 days ago", download: "1.2k" }
    },
    {
      title: "Global Climate Patterns 2023",
      desc: "Comprehensive dataset covering temperature anomalies, precipitation levels, and oceanic currents across 5 continents.",
      type: "DATASET",
      typeColor: "text-blue-500 bg-blue-50 dark:bg-blue-900/20",
      icon: <Database size={20} />,
      stats: { time: "1 week ago", download: "850" }
    },
    {
      title: "Neural Networks & Ethics",
      desc: "Exploring the bias inherent in large language models and proposing a framework for ethical AI development.",
      type: "JOURNAL",
      typeColor: "text-purple-500 bg-purple-50 dark:bg-purple-900/20",
      icon: <Globe size={20} />,
      stats: { time: "3 days ago", view: "3.4k" }
    },
    {
      title: "Modern Sociology",
      desc: "A foundational text revisiting classical sociological theories in the context of the digital age.",
      type: "BOOK",
      typeColor: "text-green-500 bg-green-50 dark:bg-green-900/20",
      icon: <Book size={20} />,
      stats: { time: "1 month ago", rating: "4.9" }
    },
    {
      title: "Historical Manuscripts",
      desc: "Digitized collection of 19th-century European political manuscripts and personal letters.",
      type: "ARCHIVE",
      typeColor: "text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20",
      icon: <Folder size={20} />,
      stats: { time: "2 weeks ago", status: "Premium" }
    }
  ];

  return (
    <div className="flex h-screen bg-background-dark text-gray-200 overflow-hidden font-lexend">
      {/* App Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 ml-64 flex flex-col h-full overflow-hidden bg-[#F4F1DE] dark:bg-background-dark relative">
        {/* Top Header */}
        <header className="flex-shrink-0 h-16 bg-white/60 dark:bg-black/20 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 md:px-10 z-20">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-lexend font-bold text-gray-900 dark:text-white">Academic Resources</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                className="pl-10 pr-4 py-2 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-64 text-white"
                placeholder="Search journals, articles..."
                type="text"
              />
            </div>
            <button className="p-2 text-gray-500 hover:text-primary transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span>
            </button>
            <button className="p-2 text-gray-500 hover:text-primary transition-colors">
              <Moon size={20} className="dark:hidden" />
              <Sun size={20} className="hidden dark:block" />
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
          {/* Hero Banner */}
          <div className="max-w-6xl mx-auto mb-10">
            <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-black dark:from-surface-dark dark:to-black rounded-2xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl border border-white/5">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary opacity-10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary opacity-5 rounded-full blur-2xl -ml-10 -mb-10"></div>

              <div className="relative z-10 max-w-2xl">
                <span className="inline-block py-1 px-3 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-semibold tracking-wider mb-4 uppercase">
                  Premium Database
                </span>
                <h2 className="text-3xl md:text-5xl font-lexend font-bold mb-4 leading-tight">
                  Accelerate your thesis research with AI-curated sources.
                </h2>
                <p className="text-gray-400 mb-8 leading-relaxed text-lg">
                  Access millions of peer-reviewed articles, journals, and datasets instantly. Our AI summarizes key findings and suggests relevant citations.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1 max-w-lg">
                    <input
                      className="w-full pl-4 pr-12 py-3.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white/20 backdrop-blur-sm transition-all"
                      placeholder="What are you researching today?"
                      type="text"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors shadow-lg">
                      <ArrowRight size={18} />
                    </button>
                  </div>
                  <button className="px-6 py-3.5 rounded-lg border border-white/30 text-white font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                    <Filter size={18} />
                    Advanced Filters
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Categories Filter */}
          <div className="max-w-6xl mx-auto mb-8">
            <div className="flex flex-wrap gap-3">
              {categories.map((cat, i) => (
                <button
                  key={cat}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${i === 0
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-primary hover:text-primary'
                    }`}
                >
                  {cat}
                </button>
              ))}
              <button className="ml-auto text-sm text-primary font-medium flex items-center hover:underline">
                View all categories
                <ArrowRight size={16} className="ml-1" />
              </button>
            </div>
          </div>

          {/* Resource Grid */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {resourceCards.map((card, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="group bg-white dark:bg-surface-dark rounded-xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${card.typeColor}`}>
                    {card.icon}
                  </div>
                  <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-[10px] font-bold text-gray-500 dark:text-gray-400 rounded uppercase">
                    {card.type}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 font-lexend group-hover:text-primary transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2 leading-relaxed">
                  {card.desc}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-400 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-1">
                    <Clock size={12} />
                    {card.stats.time}
                  </div>
                  <div className="flex items-center gap-1">
                    {card.stats.download && <><Download size={12} /> {card.stats.download}</>}
                    {card.stats.view && <><Eye size={12} /> {card.stats.view}</>}
                    {card.stats.rating && <><Star size={12} className="text-yellow-500 fill-yellow-500" /> {card.stats.rating}</>}
                    {card.stats.status && <><Lock size={12} /> {card.stats.status}</>}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Request Card */}
            <div className="group bg-transparent rounded-xl p-6 border-2 border-dashed border-gray-300 dark:border-gray-700 flex flex-col items-center justify-center text-center hover:border-primary transition-colors cursor-pointer">
              <div className="p-4 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-400 mb-3 group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                <Plus size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Request Resource</h3>
              <p className="text-sm text-gray-400">Can't find what you need? Ask our AI.</p>
            </div>
          </div>

          {/* Collections Section */}
          <div className="max-w-6xl mx-auto mb-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-lexend font-bold text-gray-900 dark:text-white">Research Collections</h2>
              <button className="text-sm text-primary font-medium hover:underline">View all</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Bio-Technology Thesis", papers: 12, update: "yesterday", color: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-500" },
                { title: "Macroeconomics 101", papers: 24, update: "3 days ago", color: "bg-teal-100 dark:bg-teal-900/30 text-teal-500" }
              ].map((col, idx) => (
                <div key={idx} className="bg-white dark:bg-surface-dark rounded-xl p-5 border border-gray-100 dark:border-gray-800 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer">
                  <div className={`w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0 ${col.color}`}>
                    <Folder size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 dark:text-white">{col.title}</h4>
                    <p className="text-sm text-gray-500 mt-1">{col.papers} papers • Updated {col.update}</p>
                  </div>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                    <ChevronRight size={20} className="text-gray-400" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Area */}
          <footer className="max-w-6xl mx-auto mt-20 pb-10 border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
            <div>© 2026 Sankora Academic AI. All rights reserved.</div>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-primary">Privacy</a>
              <a href="#" className="hover:text-primary">Terms</a>
              <a href="#" className="hover:text-primary">Support</a>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default Resources;
