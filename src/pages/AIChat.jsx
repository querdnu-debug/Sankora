import React, { useState } from 'react';
import {
  Plus, MessageSquare, Settings, Share2, MoreHorizontal,
  User, Send, Paperclip, Mic, Sparkles, ThumbsUp,
  Copy, RefreshCw, Loader2, Globe, School, LayoutDashboard, GraduationCap, BookOpen, BarChart3, Edit3, Quote
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { motion } from 'framer-motion';

const AIChat = () => {
  const [messages, setMessages] = useState([
    {
      role: 'user',
      content: "I'm working on my thesis about the impact of AI on early childhood education. I need to structure a literature review. Can you help me outline the key themes I should cover, focusing on social development and cognitive skills?",
      time: '10:42 AM'
    },
    {
      role: 'ai',
      content: "Certainly. Structuring a literature review for such a dynamic topic requires balancing technological capabilities with developmental psychology. Here is a proposed outline focusing on Social Development and Cognitive Skills:",
      time: '10:43 AM',
      hasOutline: true
    }
  ]);

  return (
    <div className="flex h-screen bg-background-dark text-gray-200 overflow-hidden font-lexend">
      {/* Main App Sidebar */}
      <Sidebar />

      {/* Main Content Area (including Chat History Sidebar + Chat) */}
      <main className="flex-1 ml-64 flex overflow-hidden">

        {/* Chat History Sidebar */}
        <aside className="w-72 bg-surface-dark border-r border-gray-800 hidden lg:flex flex-col">
          <div className="p-4">
            <button className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white py-3 px-4 rounded-xl transition-all shadow-lg shadow-primary/20 font-medium">
              <Plus size={18} />
              New Research Thread
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-6">
            <div>
              <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-2">Today</h3>
              <ul className="space-y-1">
                <li>
                  <button className="w-full text-left px-3 py-2 rounded-lg bg-gray-800/50 text-primary text-sm font-medium truncate flex items-center gap-2 border border-primary/20">
                    <MessageSquare size={16} />
                    Thesis Literature Review
                  </button>
                </li>
                <li>
                  <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-800 text-gray-400 text-sm truncate flex items-center gap-2 transition-colors">
                    <MessageSquare size={16} />
                    Methodology Section Draft
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Previous 7 Days</h3>
              <ul className="space-y-1">
                {["Qualitative Analysis Help", "Citation Formatting APA 7", "Abstract Summarization"].map((text) => (
                  <li key={text}>
                    <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-800 text-gray-400 text-sm truncate flex items-center gap-2 transition-colors">
                      <MessageSquare size={16} />
                      {text}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {/* Chat Conversation Section */}
        <section className="flex-1 flex flex-col relative bg-[#F9F5F0] dark:bg-background-dark">
          {/* Internal Header */}
          <div className="h-14 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 bg-white/50 dark:bg-surface-dark/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-2">
              <span className="font-lexend font-medium text-gray-900 dark:text-gray-100">Thesis Literature Review</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/10 text-primary uppercase tracking-wider">Research Mode</span>
            </div>
            <div className="flex items-center gap-3">
              <button className="text-gray-400 hover:text-primary transition-colors" title="Export Chat">
                <Share2 size={18} />
              </button>
              <button className="text-gray-400 hover:text-primary transition-colors" title="More Options">
                <MoreHorizontal size={18} />
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 scroll-smooth">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} w-full`}>
                <div className={`flex gap-4 max-w-3xl ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 shadow-sm ${msg.role === 'user' ? 'bg-gray-700' : 'bg-gradient-to-br from-primary to-orange-400 text-white'
                    }`}>
                    {msg.role === 'user' ? <User size={16} className="text-gray-300" /> : <Sparkles size={16} />}
                  </div>

                  <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`p-6 rounded-2xl shadow-sm border ${msg.role === 'user'
                        ? 'bg-white dark:bg-surface-dark text-gray-800 dark:text-gray-100 rounded-tr-sm border-gray-100 dark:border-gray-700'
                        : 'bg-[#F2EBE3] dark:bg-[#2E2E2E] text-gray-800 dark:text-gray-100 rounded-tl-sm border-transparent'
                      }`}>
                      <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>

                      {msg.hasOutline && (
                        <div className="mt-4 space-y-4">
                          <div className="bg-white/60 dark:bg-surface-dark/60 p-4 rounded-xl border border-gray-200/50 dark:border-gray-600/30">
                            <h4 className="font-lexend font-semibold text-primary mb-2">1. Theoretical Frameworks</h4>
                            <ul className="list-disc list-inside text-sm space-y-1 text-gray-700 dark:text-gray-300 ml-1">
                              <li>Vygotsky's Sociocultural Theory (ZPD and AI as a scaffold).</li>
                              <li>Piaget's Stages of Cognitive Development in the digital age.</li>
                            </ul>
                          </div>
                          <div className="bg-white/60 dark:bg-surface-dark/60 p-4 rounded-xl border border-gray-200/50 dark:border-gray-600/30">
                            <h4 className="font-lexend font-semibold text-primary mb-2">2. Impact on Cognitive Skills</h4>
                            <ul className="list-disc list-inside text-sm space-y-1 text-gray-700 dark:text-gray-300 ml-1">
                              <li>Personalized Learning: Adaptive algorithms improving retention.</li>
                              <li>Critical Thinking: Risks of over-reliance on AI solutions.</li>
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-[10px] text-gray-500 font-medium uppercase">{msg.time}</span>
                      {msg.role === 'ai' && (
                        <div className="flex items-center gap-2">
                          <button className="p-1 hover:text-primary transition-colors"><ThumbsUp size={12} /></button>
                          <button className="p-1 hover:text-primary transition-colors"><Copy size={12} /></button>
                          <button className="p-1 hover:text-primary transition-colors"><RefreshCw size={12} /></button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Thinking / Searching Animation */}
            <div className="flex w-full">
              <div className="flex gap-4 max-w-3xl">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center mt-1 text-white shadow-sm">
                  <Sparkles size={16} />
                </div>
                <div className="bg-[#F2EBE3] dark:bg-[#2E2E2E] p-6 rounded-2xl rounded-tl-sm shadow-sm w-full">
                  <div className="flex items-center gap-2 mb-3 text-primary text-sm font-medium">
                    <Loader2 size={18} className="animate-spin" />
                    Searching academic databases...
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/4 animate-pulse"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Input Area */}
          <div className="p-4 md:p-6 bg-[#F9F5F0] dark:bg-background-dark sticky bottom-0">
            <div className="max-w-4xl mx-auto relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <button className="p-2 text-gray-400 hover:text-primary transition-colors hover:bg-white/10 rounded-full">
                  <Paperclip size={20} />
                </button>
                <button className="p-2 text-gray-400 hover:text-primary transition-colors hover:bg-white/10 rounded-full">
                  <Mic size={20} />
                </button>
              </div>
              <textarea
                className="w-full bg-white dark:bg-surface-dark border-2 border-transparent focus:border-primary/30 rounded-3xl pl-24 pr-16 py-4 shadow-xl resize-none text-gray-800 dark:text-gray-100 placeholder-gray-400 focus:ring-0 transition-all outline-none"
                placeholder="Ask Sankora about your research..."
                rows="1"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary-hover text-white p-2.5 rounded-full shadow-lg transition-transform active:scale-90">
                <Send size={20} />
              </button>
            </div>
            <p className="text-center text-[10px] text-gray-500 mt-3">
              AI can make mistakes. Please verify important information.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AIChat;
