'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, GraduationCap, UserPlus, LogIn } from 'lucide-react';
import { useTheme } from '@/lib/ThemeProvider';
import { Sun, Moon } from 'lucide-react';
import { useLoading } from '@/lib/LoadingProvider';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const { theme, toggleTheme } = useTheme();
    const { setIsLoading } = useLoading();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About Us', href: '/about' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <nav className={`fixed w-full z-[60] transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-lg border-b border-secondary/10 py-4' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="p-2 bg-primary rounded-xl text-white group-hover:rotate-12 transition-transform">
                        <GraduationCap size={24} />
                    </div>
                    <span className="text-xl font-bold tracking-tight">Skyhawk <span className="text-primary font-black uppercase text-sm align-top">Public</span></span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`text-sm font-semibold transition-colors ${pathname === link.href ? 'text-primary' : 'text-secondary hover:text-primary'}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="h-6 w-[1px] bg-secondary/20" />
                    <button onClick={toggleTheme} className="p-2 rounded-xl hover:bg-foreground/5 transition-colors">
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </button>
                    <div className="flex items-center gap-3">
                        <Link
                            href="/login"
                            onClick={() => setIsLoading(true)}
                            className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-secondary hover:text-primary transition-colors"
                        >
                            <LogIn size={18} /> Sign In
                        </Link>
                        <Link
                            href="/register"
                            onClick={() => setIsLoading(true)}
                            className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all"
                        >
                            Join Us <UserPlus size={18} />
                        </Link>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden p-2 text-secondary cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background border-b border-secondary/10 overflow-hidden"
                    >
                        <div className="p-6 space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block text-lg font-bold text-secondary hover:text-primary"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-4 flex flex-col gap-3">
                                <Link
                                    href="/login"
                                    onClick={() => {
                                        setIsOpen(false);
                                        setIsLoading(true);
                                    }}
                                    className="w-full py-4 bg-foreground/5 rounded-2xl text-center font-bold"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href="/register"
                                    onClick={() => {
                                        setIsOpen(false);
                                        setIsLoading(true);
                                    }}
                                    className="w-full py-4 bg-primary text-white rounded-2xl text-center font-bold shadow-lg shadow-primary/20"
                                >
                                    Join Us
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
