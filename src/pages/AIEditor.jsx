import React from 'react';
import {
  School, Menu, ChevronDown, FileText, Library, Quote,
  Wand2, CheckCircle, Brain, History, Share2,
  Bold, Italic, Type, MessageSquarePlus, Lightbulb, X, ChevronRight
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { motion } from 'framer-motion';

const AIEditor = () => {
  return (
    <div className="flex h-screen bg-background-dark text-gray-200 overflow-hidden font-lexend">
      {/* Reusing the Main Sidebar */}
      <Sidebar />

      {/* Main Editor Space */}
      <main className="flex-1 ml-64 flex flex-col h-full overflow-hidden bg-[#F9F8F4] dark:bg-neutral-900 relative">
        {/* Editor Toolbar Header */}
        <header className="h-16 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border-b border-gray-200 dark:border-white/5 flex items-center justify-between px-8 z-10 sticky top-0">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <span>My Thesis</span>
            <ChevronRight size={14} />
            <span className="text-gray-900 dark:text-white font-medium">Chapter 1: Introduction</span>
            <span className="px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs ml-2">Saved</span>
          </div>

          <div className="flex items-center gap-1 bg-white dark:bg-white/5 p-1 rounded-lg border border-gray-200 dark:border-white/10 shadow-sm">
            <button className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300 transition-colors">
              <Bold size={18} />
            </button>
            <button className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300 transition-colors">
              <Italic size={18} />
            </button>
            <div className="w-px h-4 bg-gray-300 dark:bg-white/20 mx-1"></div>
            <button className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300 transition-colors flex items-center gap-1">
              <span className="text-sm font-medium w-16 text-left pl-1">Normal</span>
              <ChevronDown size={14} />
            </button>
            <div className="w-px h-4 bg-gray-300 dark:bg-white/20 mx-1"></div>
            <button className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300 transition-colors">
              <MessageSquarePlus size={18} />
            </button>
            <button className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/10 text-primary transition-colors">
              <Wand2 size={18} />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-1 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white transition-colors text-sm font-medium">
              <History size={18} />
              <span className="hidden xl:inline">History</span>
            </button>
            <button className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg shadow-primary/20 transition-all flex items-center gap-2">
              <span>Export</span>
              <Share2 size={14} />
            </button>
          </div>
        </header>

        {/* Editor Content Area */}
        <div className="flex-1 overflow-y-auto flex justify-center p-8 lg:p-12 relative">
          {/* AI Suggestion Floating Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-32 right-8 xl:right-16 w-72 bg-white dark:bg-[#1C1C1C] border border-primary/20 rounded-xl shadow-xl p-4 z-20 hidden lg:block"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Lightbulb size={16} className="text-primary" />
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">AI Suggestion</span>
              </div>
              <button className="text-gray-400 hover:text-white">
                <X size={14} />
              </button>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3 leading-relaxed">
              This paragraph lacks a concrete example to support your claim about neural plasticity. Consider citing <span className="text-primary italic cursor-pointer hover:underline">Hebb (1949)</span> here.
            </p>
            <div className="flex gap-2">
              <button className="flex-1 bg-primary hover:bg-primary-hover text-white text-xs font-medium py-1.5 rounded transition-colors">
                Apply Fix
              </button>
              <button className="flex-1 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 text-gray-600 dark:text-gray-300 text-xs font-medium py-1.5 rounded transition-colors">
                Ignore
              </button>
            </div>
          </motion.div>

          {/* Simulated White Paper */}
          <article className="w-full max-w-[850px] bg-white dark:bg-[#1a1a1a] min-h-[1000px] shadow-sm border border-gray-200 dark:border-white/5 py-16 px-12 sm:px-16 md:px-24 mb-20 rounded-sm">
            <div className="max-w-none">
              <h1 className="text-4xl font-serif font-bold mb-8 text-gray-900 dark:text-white leading-tight">
                The Evolution of Neural Architecture in Cognitive Computing
              </h1>
              <p className="text-gray-500 text-sm font-sans mb-10 italic">Last edited 2 minutes ago by AI Assistant</p>

              <h2 className="text-2xl font-serif font-bold text-gray-800 dark:text-gray-100 mt-8 mb-4">1. Introduction</h2>
              <p className="leading-relaxed text-gray-800 dark:text-gray-300 mb-6 font-serif text-lg">
                The intersection of biological neural networks and artificial intelligence has long been a subject of intense academic scrutiny. Since the early perceptron models proposed by Rosenblatt in 1958, the field has undergone a paradigm shift, moving from simple linear classifiers to complex, deep learning architectures capable of mimicking high-level cognitive functions.
              </p>

              <p className="leading-relaxed text-gray-800 dark:text-gray-300 mb-6 relative group font-serif text-lg">
                <span className="bg-primary/10 dark:bg-primary/20 -mx-1 px-1 rounded cursor-pointer border-b-2 border-primary/50" title="AI Suggestion Available">
                  However, a critical gap remains in our understanding of how synaptic plasticity—the ability of synapses to strengthen or weaken over time—can be effectively modeled in silico without incurring prohibitive computational costs.
                </span>
                <span className="absolute -right-8 top-1 opacity-100 text-primary">
                  <Wand2 size={16} />
                </span>
              </p>

              <p className="leading-relaxed text-gray-800 dark:text-gray-300 mb-6 font-serif text-lg">
                This thesis posits that by integrating Hebbian learning principles with modern transformer architectures, we can achieve a more robust and energy-efficient form of artificial general intelligence. We will examine three distinct architectural variations, evaluating their performance on standardized cognitive benchmarks.
              </p>

              <h2 className="text-2xl font-serif font-bold text-gray-800 dark:text-gray-100 mt-8 mb-4">2. Literature Review</h2>
              <p className="leading-relaxed text-gray-800 dark:text-gray-300 mb-6 font-serif text-lg">
                Current state-of-the-art models, such as GPT-4 and Claude 3, rely heavily on static weights determined during the pre-training phase. While effective for a broad range of tasks, this approach fundamentally differs from the continuous learning observed in biological systems.
              </p>

              <div className="bg-primary/5 dark:bg-black/30 p-6 border-l-4 border-primary my-8 rounded-r-lg">
                <p className="text-lg text-gray-600 dark:text-gray-400 italic mb-3 font-serif">
                  "The rigidity of pre-trained weights represents the single greatest bottleneck in the development of truly adaptive AI systems."
                </p>
                <p className="text-sm font-bold text-gray-800 dark:text-gray-200">
                  — Dr. Elena Vasquez, <span className="italic">Journal of Computational Neuroscience (2023)</span>
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Footer Info Bar */}
        <footer className="h-8 bg-white dark:bg-neutral-900 border-t border-gray-200 dark:border-white/5 flex items-center justify-between px-4 text-xs text-gray-500 dark:text-gray-400 z-10">
          <div className="flex gap-4">
            <span>Page 1 of 42</span>
            <span>3,412 words</span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Saved
            </span>
          </div>
          <div className="flex gap-4">
            <span className="hover:text-primary cursor-pointer">English (US)</span>
            <span className="hover:text-primary cursor-pointer">Accessibility: ON</span>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default AIEditor;
