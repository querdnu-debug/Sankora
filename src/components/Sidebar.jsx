import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    GraduationCap,
    BookOpen,
    BarChart3,
    Edit3,
    MessageSquare,
    Users,
    Settings,
    User,
    ChevronDown,
    FileUp,
    Sparkles
} from 'lucide-react';

const Sidebar = () => {
    const menuItems = [
        { label: 'Espace de Travail', type: 'header' },
        { icon: <LayoutDashboard size={20} />, label: 'Tableau de Bord', path: '/dashboard' },
        { icon: <GraduationCap size={20} />, label: 'Nouveau Projet', path: '/create-project' },
        { icon: <BookOpen size={20} />, label: 'Bibliothèque', path: '/resources' },
        { icon: <BarChart3 size={20} />, label: 'Analyses', path: '/tracker' },

        { label: 'Outils IA', type: 'header' },
        { icon: <Edit3 size={20} />, label: 'Éditeur IA', path: '/editor' },
        { icon: <MessageSquare size={20} />, label: 'Chat IA', path: '/chat' },
        { icon: <Sparkles size={20} />, label: 'Simulateur Viva', path: '/viva' },

        { label: 'Communauté', type: 'header' },
        { icon: <MessageSquare size={20} />, label: 'Messagerie', path: '/messages' },
        { icon: <Users size={20} />, label: 'Groupes', path: '/groups' },

        { label: 'Sortie', type: 'header' },
        { icon: <FileUp size={20} />, label: 'Export', path: '/export' },
    ];

    return (
        <aside className="w-64 bg-surface-dark text-gray-400 flex flex-col fixed h-full z-20 border-r border-gray-800">
            <div className="h-20 flex items-center px-8 border-b border-gray-800">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-xl">
                        S
                    </div>
                    <span className="text-white text-xl font-lexend font-semibold tracking-wide">Sankora</span>
                </div>
            </div>

            <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1 custom-scrollbar">
                {menuItems.map((item, index) => (
                    item.type === 'header' ? (
                        <div key={index} className="px-4 mb-2 mt-6 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 first:mt-0">
                            {item.label}
                        </div>
                    ) : (
                        <NavLink
                            key={index}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 ${isActive
                                    ? 'bg-primary/10 text-primary shadow-lg shadow-primary/5 font-bold'
                                    : 'hover:bg-gray-800/50 hover:text-white'
                                }`
                            }
                        >
                            {item.icon}
                            <span className="text-sm">{item.label}</span>
                        </NavLink>
                    )
                ))}
            </nav>

            <div className="p-4 border-t border-gray-800 bg-black/10">
                <NavLink
                    to="/profile"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors group ${isActive ? 'bg-gray-800/80' : 'hover:bg-gray-800/50'}`
                    }
                >
                    <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                        <User size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white truncate">Dr. Sarah C.</p>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Plan Pro</p>
                    </div>
                    <Settings size={14} className="text-gray-500 group-hover:text-white" />
                </NavLink>
            </div>
        </aside>
    );
};

export default Sidebar;
