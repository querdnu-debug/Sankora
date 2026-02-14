import React from 'react';
import {
  Trophy, PieChart, Edit3, Book, TrendingUp,
  Calendar, FileDown, Plus, CheckCircle2,
  Clock, Flame, Star, ChevronRight
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { motion } from 'framer-motion';

const ProgressTracker = () => {
  const writingStats = [
    { day: 1, val: 20 }, { day: 2, val: 40 }, { day: 3, val: 60 }, { day: 4, val: 80 },
    { day: 5, val: 10 }, { day: 6, val: 30 }, { day: 7, val: 70 }, { day: 8, val: 90 },
    { day: 9, val: 85 }, { day: 10, val: 30 }, { day: 11, val: 15 }, { day: 12, val: 5 },
    { day: 13, val: 45 }, { day: 14, val: 75 }, { day: 15, val: 95 }, { day: 16, val: 100 },
    { day: 17, val: 80 }, { day: 18, val: 40 }, { day: 19, val: 20 }, { day: 20, val: 55 },
    { day: 21, val: 85 }, { day: 22, val: 90 }, { day: 23, val: 65 }, { day: 24, val: 25 },
    { day: 25, val: 10 }, { day: 26, val: 45 }, { day: 27, val: 75 }, { day: 28, val: 88 }
  ];

  const chapters = [
    { id: 1, title: "Introduction", progress: 100, status: "Completed" },
    { id: 2, title: "Literature Review", progress: 92, status: "Refining" },
    { id: 3, title: "Methodology", progress: 45, status: "Drafting" },
    { id: 4, title: "Results & Analysis", progress: 12, status: "Planning" }
  ];

  return (
    <div className="flex h-screen bg-background-dark text-gray-200 overflow-hidden font-lexend">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 ml-64 overflow-y-auto h-screen relative bg-[#1a100c]">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
          {/* Header */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h1 className="text-3xl font-bold text-white mb-1 font-lexend">Good evening, Alex.</h1>
              <p className="text-gray-400">You're making great progress on your methodology chapter.</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/10 hover:bg-white/5 text-gray-300 transition-all text-sm font-medium">
                <FileDown size={18} />
                Export Draft
              </button>
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-dark text-white shadow-lg shadow-primary/20 transition-all text-sm font-medium">
                <Plus size={18} />
                New Entry
              </button>
            </div>
          </header>

          {/* Top Grid: Major Stats & Heatmap */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
            {/* Main Circular Progress Card */}
            <div className="lg:col-span-4 bg-surface-dark border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-all">
                <Trophy size={60} className="text-primary" />
              </div>
              <h3 className="text-gray-400 font-medium mb-6 flex items-center gap-2">
                <PieChart size={16} /> Overall Completion
              </h3>

              <div className="flex items-center justify-center py-4">
                <div className="relative w-48 h-48">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2.5" />
                    <motion.circle
                      cx="18" cy="18" r="16"
                      fill="none"
                      stroke="#ee652b"
                      strokeWidth="2.5"
                      strokeDasharray="100"
                      initial={{ strokeDashoffset: 100 }}
                      animate={{ strokeDashoffset: 35 }}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-white">65%</span>
                    <span className="text-xs text-gray-500 mt-1 uppercase tracking-wider">Completed</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-center">
                <p className="text-sm text-gray-300">Next Milestone: <span className="text-primary font-medium">First Draft Review</span></p>
                <p className="text-xs text-gray-500 mt-1">Estimated completion: Nov 15th</p>
              </div>
            </div>

            {/* Stats Breakdown Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Words Written */}
              <div className="bg-surface-dark border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-primary/30 transition-all group">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-gray-400 text-sm font-medium mb-1">Total Word Count</p>
                    <h2 className="text-4xl font-bold text-white">45,201</h2>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <Edit3 size={20} />
                  </div>
                </div>
                <div className="mt-6">
                  <div className="flex justify-between text-xs text-gray-500 mb-2">
                    <span>Progress</span>
                    <span>Target: 80,000</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full relative w-[56%]">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow border-2 border-primary"></div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center text-xs text-green-400">
                    <TrendingUp size={14} className="mr-1" />
                    +2,400 words this week
                  </div>
                </div>
              </div>

              {/* Bibliography */}
              <div className="bg-surface-dark border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-primary/30 transition-all group">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-gray-400 text-sm font-medium mb-1">References</p>
                    <h2 className="text-4xl font-bold text-white">128</h2>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <Book size={20} />
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-lg p-2 text-center border border-white/5">
                    <span className="block text-xl font-bold text-white">84</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-wide">Cited</span>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2 text-center border border-white/5">
                    <span className="block text-xl font-bold text-gray-500">44</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-wide">Pending</span>
                  </div>
                </div>
                <div className="mt-3 text-xs text-gray-500 text-right">Last updated 2h ago</div>
              </div>

              {/* Activity Heatmap */}
              <div className="md:col-span-2 bg-surface-dark border border-white/5 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-300 font-medium flex items-center gap-2">
                    <Flame size={16} className="text-primary" /> Writing Streak
                  </h3>
                  <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded-md border border-primary/20 font-medium">12 Days Active</span>
                </div>
                <div className="flex gap-1 justify-between items-end h-16 w-full">
                  {writingStats.map((s, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${s.val}%` }}
                      className={`w-full bg-primary rounded-t-sm ${s.val > 90 ? 'shadow-[0_0_10px_rgba(238,101,43,0.5)]' : ''}`}
                      style={{ opacity: (s.val / 100) + 0.1 }}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-[10px] text-gray-500 mt-2 uppercase tracking-wide">
                  <span>30 Days Ago</span>
                  <span>Today</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section: Chapters & Timeline */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chapter Breakdown List */}
            <div className="lg:col-span-2 bg-surface-dark border border-white/5 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white text-lg font-semibold">Chapter Progress</h3>
                <button className="text-xs text-primary hover:text-white transition-colors">View Details</button>
              </div>
              <div className="space-y-6">
                {chapters.map((ch) => (
                  <div key={ch.id} className="group">
                    <div className="flex justify-between items-end mb-2">
                      <div>
                        <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Chapter {ch.id}</span>
                        <h4 className="text-white font-medium group-hover:text-primary transition-colors cursor-pointer">{ch.title}</h4>
                      </div>
                      <span className="text-primary font-bold">{ch.progress}%</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${ch.progress}%` }}
                        className={`bg-primary h-1.5 rounded-full ${ch.progress === 100 ? 'shadow-[0_0_10px_rgba(238,101,43,0.4)]' : ''} ${ch.progress < 50 ? 'opacity-60' : ''}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Timeline */}
            <div className="bg-surface-dark border border-white/5 rounded-2xl p-6">
              <h3 className="text-white text-lg font-semibold mb-6">Upcoming Deadlines</h3>
              <div className="relative pl-6 border-l border-white/10 space-y-8">
                <TimelineItem title="Submit Methodology Draft" time="TOMORROW" desc="Supervisor meeting at 2:00 PM" active />
                <TimelineItem title="Data Collection Complete" time="NOV 10" desc="Finalize survey responses" />
                <TimelineItem title="Chapter 4 Outline" time="NOV 25" desc="Initial structure review" />

                <button className="w-full py-2 border border-dashed border-white/10 rounded-lg text-xs text-gray-500 hover:text-primary hover:border-primary/50 transition-all flex items-center justify-center gap-2 mt-4">
                  <Plus size={14} /> Add Milestone
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 mb-4 text-center">
            <p className="text-gray-500 text-sm italic">"Research is creating new knowledge." — Neil Armstrong</p>
          </div>
        </div>
      </main>
    </div>
  );
};

const TimelineItem = ({ title, time, desc, active }) => (
  <div className="relative">
    <div className={`absolute -left-[29px] top-1 h-3 w-3 rounded-full ring-4 ring-surface-dark ${active ? 'bg-primary' : 'bg-gray-700'}`}></div>
    <p className={`text-xs font-bold mb-1 ${active ? 'text-primary' : 'text-gray-500'}`}>{time}</p>
    <h4 className="text-white font-medium text-sm">{title}</h4>
    <p className="text-xs text-gray-500 mt-1">{desc}</p>
  </div>
);

export default ProgressTracker;
