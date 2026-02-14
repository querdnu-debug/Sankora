import React from 'react';
import {
  User, Mail, Phone, School, Globe, ShieldCheck,
  MapPin, Verified, Edit, LogOut, Bell, Moon,
  Camera, Briefcase, GraduationCap, Trash2, ChevronRight
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { motion } from 'framer-motion';

const Profile = () => {
  return (
    <div className="flex h-screen bg-background-dark text-gray-200 overflow-hidden font-plus-jakarta">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 ml-64 overflow-y-auto bg-[#F4F1EA] dark:bg-background-dark relative custom-scrollbar">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-card-dark/50 backdrop-blur-md sticky top-0 z-10">
          <h1 className="text-xl font-bold dark:text-white">Paramètres du Profil</h1>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-900"></span>
            </button>
            <button className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <Moon size={20} />
            </button>
          </div>
        </header>

        {/* Profile Content */}
        <div className="p-8 md:p-12 max-w-5xl mx-auto space-y-10">

          {/* Header Card */}
          <div className="bg-white dark:bg-surface-dark rounded-3xl p-8 shadow-soft border border-gray-100 dark:border-gray-800 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none transition-all group-hover:bg-primary/10"></div>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
              <div className="relative group/avatar">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden ring-4 ring-white dark:ring-gray-800 shadow-2xl transition-transform group-hover/avatar:scale-105">
                  <img
                    alt="Profile Photo"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB32fG8uEYxXvq7ARXnlsSAj-Dp9zKqJlsmHx7D3bs-R3q4OzujocHPGx2dEphAHS7-uc2NZcgDnHGEoQJibd9E6fEHDXrwYRXYwL2VmCKkrfLtxVRdyAun2LBAQQ1EtqLRkIpyxE45L5y91bmgk8ODHhwNVDcZVQq1_N31BdOXFuMa3Eo_BafJTYzHMLYR1ai8FFWBTjowNWvhIf1bDGMQx56Ra9cSKswOg64YpytAzqfbNSFMfxb6xj6sXpAZ04spvltMuXp-dJE"
                  />
                </div>
                <button className="absolute bottom-2 right-2 bg-white dark:bg-gray-800 p-2 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">
                  <Camera size={18} />
                </button>
              </div>

              <div className="flex-1 text-center md:text-left space-y-5">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white font-serif">Dr. Sarah Connor</h2>
                  <p className="text-gray-500 text-lg font-medium mt-1">Doctorante en Intelligence Artificielle</p>
                </div>

                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  <Badge icon={<GraduationCap size={14} />} text="Post-Doctorat" color="bg-orange-50 text-orange-600 border-orange-100" />
                  <Badge icon={<Globe size={14} />} text="Europe / FR" color="bg-blue-50 text-blue-600 border-blue-100" />
                  <Badge icon={<ShieldCheck size={14} />} text="Chercheuse Active" color="bg-emerald-50 text-emerald-600 border-emerald-100" />
                </div>

                <div className="pt-2">
                  <button className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-2xl font-bold shadow-xl shadow-primary/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 mx-auto md:mx-0">
                    <Edit size={18} />
                    Modifier le profil
                  </button>
                </div>
              </div>

              {/* Stats Desktop */}
              <div className="hidden lg:flex gap-10 border-l border-gray-100 dark:border-gray-800 pl-10 self-center">
                <StatItem val="12" label="Articles" />
                <StatItem val="84" label="Citations" />
                <StatItem val="4.2k" label="Lectures" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main Info */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white dark:bg-surface-dark rounded-3xl p-8 shadow-soft border border-gray-100 dark:border-gray-800">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Informations Personnelles</h3>
                  <button className="text-primary text-sm font-bold hover:underline">Editer</button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <InfoField label="Prénom" val="Sarah" />
                  <InfoField label="Nom" val="Connor" />
                  <InfoField label="Email" val="sarah.connor@uni.edu" verified />
                  <InfoField label="Téléphone" val="+33 6 12 34 56 78" />
                  <div className="sm:col-span-2">
                    <InfoField label="Biographie" val="Chercheuse passionnée par l'intersection entre le deep learning et les neurosciences cognitives. Travaille actuellement sur sa thèse concernant les cadres éthiques de l'IA dans l'éducation." long />
                  </div>
                </div>
              </div>

              {/* Academic Details */}
              <div className="bg-white dark:bg-surface-dark rounded-3xl p-8 shadow-soft border border-gray-100 dark:border-gray-800">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8">Parcours Académique</h3>
                <div className="space-y-6">
                  <AcademicRecord
                    univ="University of Cambridge"
                    degree="PhD en Informatique • 2021 - Présent"
                    color="bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20"
                    icon={<Briefcase size={20} />}
                  />
                  <AcademicRecord
                    univ="Imperial College London"
                    degree="MSc en Intelligence Artificielle • 2019 - 2020"
                    color="bg-teal-50 text-teal-600 dark:bg-teal-900/20"
                    icon={<GraduationCap size={20} />}
                  />
                </div>
              </div>
            </div>

            {/* Sidebar Settings */}
            <div className="space-y-8">
              {/* Pro Plan Card */}
              <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2D3748] text-white rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-8 -mt-8 transition-transform group-hover:scale-125"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-xl">Plan Premium</h3>
                    <span className="bg-primary/20 border border-primary/30 text-primary px-3 py-1 rounded-full text-[10px] font-bold">ACTIF</span>
                  </div>
                  <p className="text-gray-400 text-sm mb-8 leading-relaxed">Votre abonnement se renouvelle le 14 nov. 2026.</p>
                  <button className="w-full py-3 bg-white text-gray-900 rounded-xl font-bold text-sm hover:shadow-lg transition-all transform hover:-translate-y-0.5">
                    Gérer l'abonnement
                  </button>
                </div>
              </div>

              {/* Quick Toggles */}
              <div className="bg-white dark:bg-surface-dark rounded-3xl p-8 shadow-soft border border-gray-100 dark:border-gray-800">
                <h3 className="font-bold text-gray-900 dark:text-white mb-6">Préférences</h3>
                <div className="space-y-6">
                  <ToggleItem icon={<Bell size={18} />} label="Notifications Email" checked />
                  <ToggleItem icon={<Globe size={18} />} label="Profil Public" checked />
                  <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800 mt-6">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Langue</span>
                    <button className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
                      Français <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="bg-white dark:bg-surface-dark rounded-3xl p-8 shadow-soft border border-red-50 dark:border-red-900/20">
                <h3 className="font-bold text-red-600 dark:text-red-400 mb-2">Zone Critique</h3>
                <p className="text-xs text-gray-500 mb-6 leading-relaxed">Une fois votre compte supprimé, toutes vos données (thèses, analyses, notes) seront perdues définitivement.</p>
                <button className="w-full py-3 border-2 border-red-100 dark:border-red-900/50 text-red-600 dark:text-red-400 rounded-xl font-bold text-xs hover:bg-red-50 dark:hover:bg-red-900/20 transition-all flex items-center justify-center gap-2">
                  <Trash2 size={14} />
                  Supprimer mon compte
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const Badge = ({ icon, text, color }) => (
  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${color}`}>
    {icon}
    {text}
  </span>
);

const StatItem = ({ val, label }) => (
  <div className="text-center">
    <div className="text-2xl font-bold text-gray-900 dark:text-white font-serif">{val}</div>
    <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-1">{label}</div>
  </div>
);

const InfoField = ({ label, val, verified, long }) => (
  <div className="space-y-2">
    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">{label}</label>
    <div className={`p-4 bg-gray-50 dark:bg-background-dark rounded-2xl text-gray-900 dark:text-white border border-transparent hover:border-primary/30 transition-all flex items-center justify-between ${long ? 'min-h-[120px] items-start' : ''}`}>
      <span className="text-sm font-medium leading-relaxed">{val}</span>
      {verified && <Verified size={16} className="text-green-500" />}
    </div>
  </div>
);

const AcademicRecord = ({ univ, degree, color, icon }) => (
  <div className="flex items-start gap-5 p-5 rounded-2xl bg-gray-50 dark:bg-background-dark/50 border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow cursor-default group">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${color}`}>
      {icon}
    </div>
    <div>
      <h4 className="font-bold text-gray-900 dark:text-white">{univ}</h4>
      <p className="text-xs text-gray-500 mt-1 font-medium">{degree}</p>
    </div>
  </div>
);

const ToggleItem = ({ icon, label, checked }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400">
      {icon}
      <span className="text-sm font-bold">{label}</span>
    </div>
    <div className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${checked ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`}>
      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${checked ? 'left-6' : 'left-1'}`} />
    </div>
  </div>
);

export default Profile;
