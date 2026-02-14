import React from 'react';
import Sidebar from '../components/Sidebar';
import { Bell, Plus, TrendingUp, Quote, Calendar, MoreVertical, FileText, Beaker, Brain } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  return (
    <div className="flex bg-background-dark min-h-screen">
      <Sidebar />

      <main className="ml-64 flex-1 p-8 lg:p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-lexend font-bold text-white mb-2">Welcome back, Elena</h1>
            <p className="text-gray-400">Here's what's happening with your research today.</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full bg-surface-dark border border-gray-800 hover:border-primary transition-colors text-gray-400">
              <Bell size={20} />
            </button>
            <button className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-full font-medium flex items-center gap-2 transition-colors shadow-lg shadow-primary/20">
              <Plus size={18} />
              New Project
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard
            icon={<TrendingUp className="text-primary" />}
            label="Global Progress"
            value="64%"
            badge="+12% this week"
            footer="Thesis Draft v2.0 almost complete"
            progress={64}
          />
          <StatCard
            icon={<Quote className="text-primary" />}
            label="References Collected"
            value="128"
            type="icons"
          />
          <StatCard
            icon={<Calendar className="text-primary" />}
            label="Next Deadline"
            value="Chapter 3 Submission"
            footer="Due Oct 24th, 2026"
            badge="3 Days Left"
            badgeColor="bg-orange-900/30 text-orange-400"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Projects Table */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-lexend font-bold text-white">Recent Projects</h2>
              <button className="text-sm font-medium text-primary hover:text-primary-hover flex items-center gap-1">
                View All
              </button>
            </div>
            <div className="bg-surface-dark rounded-2xl shadow-sm border border-gray-800 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-800 text-gray-500 text-xs uppercase tracking-wider">
                    <th className="p-5 font-semibold">Project Name</th>
                    <th className="p-5 font-semibold">Last Edited</th>
                    <th className="p-5 font-semibold">Status</th>
                    <th className="p-5 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  <ProjectRow
                    name="PhD Thesis: Chapter 4"
                    type="Academic Paper"
                    edited="2 hours ago"
                    status="In Progress"
                    statusColor="bg-yellow-900/30 text-yellow-400"
                    icon={<FileText className="text-blue-400" />}
                  />
                  <ProjectRow
                    name="Qualitative Analysis"
                    type="Data Set"
                    edited="Yesterday"
                    status="Completed"
                    statusColor="bg-green-900/30 text-green-400"
                    icon={<Beaker className="text-purple-400" />}
                  />
                  <ProjectRow
                    name="AI Ethics Review"
                    type="Literature Review"
                    edited="Oct 18, 2026"
                    status="Draft"
                    statusColor="bg-gray-700 text-gray-300"
                    icon={<Brain className="text-pink-400" />}
                  />
                </tbody>
              </table>
            </div>
          </div>

          {/* Tasks Sidebar */}
          <div className="space-y-6">
            <h2 className="text-xl font-lexend font-bold text-white">Upcoming Tasks</h2>
            <div className="bg-surface-dark p-6 rounded-2xl border border-gray-800">
              <div className="space-y-5">
                <TaskItem label="Review introduction draft" completed={true} date="Completed today" />
                <TaskItem label="Synthesize interview findings" priority="High Priority" date="Due Tomorrow" />
                <TaskItem label="Format bibliography (APA 7)" date="Due Oct 25" />
                <TaskItem label="Email supervisor for feedback" date="Due Oct 27" />
              </div>
              <button className="w-full mt-6 py-2 border border-dashed border-gray-600 rounded-lg text-sm text-gray-400 hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2">
                <Plus size={14} />
                Add New Task
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const StatCard = ({ icon, label, value, badge, footer, progress, type, badgeColor }) => (
  <div className="bg-surface-dark p-6 rounded-2xl border border-gray-800 relative overflow-hidden group">
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div className="p-2 bg-primary/10 rounded-lg">
        {icon}
      </div>
      {badge && (
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${badgeColor || 'bg-green-900/30 text-green-400'}`}>
          {badge}
        </span>
      )}
    </div>
    <h3 className="text-gray-500 text-sm font-medium mb-1">{label}</h3>
    <p className={`font-lexend font-bold text-white mb-4 ${value.length > 15 ? 'text-xl' : 'text-3xl'}`}>{value}</p>
    {progress !== undefined && (
      <div className="w-full bg-gray-800 rounded-full h-2 mb-2">
        <div className="bg-primary h-2 rounded-full" style={{ width: `${progress}%` }}></div>
      </div>
    )}
    {footer && <p className="text-xs text-gray-500">{footer}</p>}
    {type === 'icons' && (
      <div className="flex -space-x-2 overflow-hidden">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-8 w-8 rounded-full bg-gray-800 ring-2 ring-surface-dark flex items-center justify-center text-xs text-gray-500">
            <FileText size={14} />
          </div>
        ))}
      </div>
    )}
  </div>
);

const ProjectRow = ({ name, type, edited, status, statusColor, icon }) => (
  <tr className="group hover:bg-gray-800/50 transition-colors">
    <td className="p-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center">
          {icon}
        </div>
        <div>
          <p className="font-medium text-white">{name}</p>
          <p className="text-xs text-gray-500">{type}</p>
        </div>
      </div>
    </td>
    <td className="p-5 text-sm text-gray-500">{edited}</td>
    <td className="p-5">
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor}`}>
        {status}
      </span>
    </td>
    <td className="p-5 text-right">
      <button className="text-gray-500 hover:text-primary transition-colors">
        <MoreVertical size={18} />
      </button>
    </td>
  </tr>
);

const TaskItem = ({ label, completed, priority, date }) => (
  <div className="flex gap-4 group">
    <div className="mt-1">
      <input
        type="checkbox"
        checked={completed}
        readOnly
        className="w-5 h-5 rounded border-gray-600 bg-gray-800 text-primary focus:ring-primary"
      />
    </div>
    <div className={`flex-1 ${completed ? 'opacity-50' : ''}`}>
      <p className={`text-sm font-medium ${completed ? 'line-through text-gray-400' : 'text-white group-hover:text-primary transition-colors'}`}>
        {label}
      </p>
      <div className="flex items-center gap-2 mt-1">
        {priority && <span className="text-xs bg-red-900/20 text-red-500 px-2 py-0.5 rounded">{priority}</span>}
        <span className="text-xs text-gray-500">{date}</span>
      </div>
    </div>
  </div>
);

export default Dashboard;
