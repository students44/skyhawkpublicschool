'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/lib/ThemeProvider';
import { useSession, signOut } from 'next-auth/react';
import { useLoading } from '@/lib/LoadingProvider';
import {
    LayoutDashboard,
    GraduationCap,
    CheckCircle2,
    BookOpen,
    Bell,
    LogOut,
    User,
    Sun,
    Moon,
    Clock,
    DollarSign,
    Award,
    School
} from 'lucide-react';

const StudentLayout = ({ children }: { children: React.ReactNode }) => {
    const pathname = usePathname();
    const { theme, toggleTheme } = useTheme();
    const { data: session } = useSession();
    const { setIsLoading } = useLoading();
    const [settings, setSettings] = React.useState<any>(null);

    React.useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const res = await fetch('/api/settings');
            const data = await res.json();
            if (res.ok) setSettings(data);
        } catch (error) {
            console.error('Error fetching settings:', error);
        }
    };

    const menuItems = [
        { name: 'Dashboard', href: '/student/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'My Attendance', href: '/student/attendance', icon: <CheckCircle2 size={20} /> },
        { name: 'Timetable', href: '/student/timetable', icon: <Clock size={20} /> },
        { name: 'My Results', href: '/student/results', icon: <Award size={20} /> },
        { name: 'Fees', href: '/student/fees', icon: <DollarSign size={20} /> },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground flex transition-colors duration-300">
            {/* Sidebar */}
            <aside className="w-64 bg-background/80 backdrop-blur-md border-r border-secondary/20 flex flex-col fixed inset-y-0 z-50">
                <div className="p-6">
                    <Link href="/student/dashboard" className="flex items-center gap-3">
                        {settings?.logo ? (
                            <img src={settings.logo} alt="Logo" className="w-10 h-10 object-contain" />
                        ) : (
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                                <School size={24} />
                            </div>
                        )}
                        <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent truncate">
                            {settings?.schoolName || 'Student Portal'}
                        </h2>
                    </Link>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-1">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => {
                                    if (pathname !== item.href) setIsLoading(true);
                                }}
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
                    <Link
                        href="/student/profile"
                        onClick={() => setIsLoading(true)}
                        className="bg-foreground/5 hover:bg-foreground/10 transition-colors rounded-2xl p-4 flex items-center gap-3 group"
                    >
                        <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center font-bold text-lg text-primary overflow-hidden">
                            {session?.user?.image ? (
                                <img src={session.user.image} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                <User size={20} />
                            )}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold truncate group-hover:text-primary transition-colors">
                                {session?.user?.name || 'Student'}
                            </p>
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    signOut({ callbackUrl: '/' });
                                }}
                                className="text-xs text-secondary hover:text-red-500 transition-colors"
                            >
                                Logout
                            </button>
                        </div>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col pl-64">
                <header className="h-16 bg-background/50 backdrop-blur-sm border-b border-secondary/10 flex items-center justify-between px-8 sticky top-0 z-40">
                    <h1 className="text-lg font-semibold capitalize">
                        {pathname.split('/').pop()?.replace('-', ' ') || 'Dashboard'}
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

export default StudentLayout;
