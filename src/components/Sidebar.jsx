import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    GraduationCap,
    BookOpen,
    BarChart3,
    Edit3,
    Quote,
    User,
    ChevronDown
} from 'lucide-react';

const Sidebar = () => {
    const menuItems = [
        { label: 'Workspace', type: 'header' },
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
        { icon: <GraduationCap size={20} />, label: 'Thesis Projects', path: '/create-project' },
        { icon: <BookOpen size={20} />, label: 'Literature Review', path: '/resources' },
        { icon: <BarChart3 size={20} />, label: 'Data Analysis', path: '/tracker' },
        { label: 'Tools', type: 'header' },
        { icon: <Edit3 size={20} />, label: 'AI Editor', path: '/editor' },
        { icon: <Quote size={20} />, label: 'Citations', path: '/viva' }, // Adapting to existing routes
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

            <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
                {menuItems.map((item, index) => (
                    item.type === 'header' ? (
                        <div key={index} className="px-4 mb-2 mt-4 text-xs uppercase tracking-wider font-semibold text-gray-500 first:mt-0">
                            {item.label}
                        </div>
                    ) : (
                        <NavLink
                            key={index}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive
                                    ? 'bg-gray-800/50 text-primary'
                                    : 'hover:bg-gray-800 hover:text-white'
                                }`
                            }
                        >
                            {item.icon}
                            <span className="font-medium">{item.label}</span>
                        </NavLink>
                    )
                ))}
            </nav>

            <div className="p-4 border-t border-gray-800">
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-800 transition-colors cursor-pointer group">
                    <div className="w-9 h-9 rounded-full bg-gray-700 border-2 border-gray-600 overflow-hidden">
                        {/* Placeholder for profile image */}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">Elena R.</p>
                        <p className="text-xs text-gray-500 truncate">PhD Candidate</p>
                    </div>
                    <ChevronDown size={16} className="text-gray-500 group-hover:text-white" />
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
