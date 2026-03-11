'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, School, BookOpen, ChevronRight } from 'lucide-react';

export default function MyClassesPage() {
    const [classes, setClasses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchClasses();
    }, []);

    const fetchClasses = async () => {
        try {
            const res = await fetch('/api/classes');
            const data = await res.json();
            setClasses(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold">My Assigned Classes</h2>
                <p className="text-secondary">View and manage students in your active sections.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    [1, 2, 3].map(i => <div key={i} className="h-48 bg-secondary/10 rounded-[32px] animate-pulse" />)
                ) : classes.map((cls, i) => (
                    <motion.div
                        key={cls._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-8 bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[40px] hover:border-primary/50 transition-all group"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="p-4 rounded-2xl bg-primary/10 text-primary">
                                <School size={24} />
                            </div>
                            <span className="px-3 py-1 bg-foreground/5 rounded-lg text-xs font-bold uppercase tracking-wider">{cls.section}</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-2">{cls.name}</h3>
                        <div className="flex items-center gap-4 text-secondary text-sm">
                            <div className="flex items-center gap-1"><Users size={14} /> 32 Students</div>
                            <div className="flex items-center gap-1"><BookOpen size={14} /> 6 Subjects</div>
                        </div>
                        <button className="mt-8 w-full py-4 bg-foreground/5 rounded-2xl font-bold flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-white transition-all">
                            View Class <ChevronRight size={18} />
                        </button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
