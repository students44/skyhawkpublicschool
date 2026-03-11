'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { GraduationCap, Home, ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-md w-full"
            >
                <div className="mb-8 flex justify-center">
                    <div className="p-4 bg-primary/10 rounded-2xl text-primary animate-pulse">
                        <GraduationCap size={64} />
                    </div>
                </div>

                <h1 className="text-9xl font-black text-foreground/5 absolute left-1/2 -translate-x-1/2 -top-10 -z-10 select-none">
                    404
                </h1>

                <h2 className="text-4xl font-black mb-4 tracking-tight">Page Not Found</h2>
                <p className="text-secondary text-lg mb-10 leading-relaxed">
                    Oops! It seems like the page you're looking for has graduated or doesn't exist yet. Let's get you back on track.
                </p>

                <div className="flex flex-col gap-4">
                    <Link
                        href="/"
                        className="flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white rounded-2xl font-black shadow-2xl shadow-primary/30 hover:scale-105 transition-all group"
                    >
                        <Home size={20} />
                        Back to Home
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center justify-center gap-2 px-8 py-4 bg-foreground/5 border border-secondary/10 rounded-2xl font-bold hover:bg-foreground/10 transition-colors"
                    >
                        <ArrowLeft size={20} />
                        Go Back
                    </button>
                </div>

                <div className="mt-12 pt-8 border-t border-secondary/10">
                    <p className="text-secondary text-sm mb-4 italic">Try searching for what you need:</p>
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary" size={18} />
                        <input
                            type="text"
                            placeholder="Search Skyhawk..."
                            className="w-full bg-foreground/5 border border-secondary/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                        />
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
