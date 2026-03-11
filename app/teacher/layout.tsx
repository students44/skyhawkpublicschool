'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/lib/ThemeProvider';
import {
    LayoutDashboard,
    Users,
    GraduationCap,
    CheckCircle2,
    BookOpen,
    Bell,
    LogOut,
    User,
    Sun,
    Moon,
    Clock
} from 'lucide-react';

const TeacherLayout = ({ children }: { children: React.ReactNode }) => {
    const pathname = usePathname();
    const { theme, toggleTheme } = useTheme();

    const menuItems = [
        { name: 'Dashboard', href: '/teacher/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'My Classes', href: '/teacher/classes', icon: <Users size={20} /> },
        { name: 'Attendance', href: '/teacher/attendance', icon: <CheckCircle2 size={20} /> },
        { name: 'Timetable', href: '/teacher/timetable', icon: <Clock size={20} /> },
        { name: 'Results', href: '/teacher/results', icon: <BookOpen size={20} /> },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground flex transition-colors duration-300">
            {/* Sidebar */}
            <aside className="w-64 bg-background/80 backdrop-blur-md border-r border-secondary/20 flex flex-col fixed inset-y-0 z-50">
                <div className="p-6">
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent">
                        Teacher Portal
                    </h2>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-1">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive
                                    ? 'bg-primary/10 text-primary shadow-sm'
                                    : 'text-secondary hover:bg-primary/5 hover:text-primary'
                                    }`}
                            >
                                <span>{item.icon}</span>
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-secondary/10">
                    <div className="bg-foreground/5 rounded-2xl p-4 flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center font-bold text-lg text-primary">
                            <User size={20} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold truncate">Faculty User</p>
                            <button className="text-xs text-secondary hover:text-red-500 transition-colors">Logout</button>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col pl-64">
                <header className="h-16 bg-background/50 backdrop-blur-sm border-b border-secondary/10 flex items-center justify-between px-8 sticky top-0 z-40">
                    <h1 className="text-lg font-semibold capitalize">
                        {pathname.split('/').pop() || 'Dashboard'}
                    </h1>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 text-secondary hover:text-primary transition-colors bg-secondary/10 rounded-lg"
                        >
                            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                        </button>
                        <button className="p-2 text-secondary hover:text-primary transition-colors">
                            <Bell size={20} />
                        </button>
                    </div>
                </header>

                <div className="flex-1 p-8">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default TeacherLayout;
