'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2, Award, Clock, Calendar, DollarSign } from 'lucide-react';
import { CardSkeleton } from '@/components/ui/Skeletons';

export default function StudentDashboard() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const stats = [
        { title: 'Attendance', value: '92%', icon: <CheckCircle2 />, color: 'bg-green-500' },
        { title: 'GPA', value: '3.8', icon: <Award />, color: 'bg-amber-500' },
        { title: 'Courses', value: '6', icon: <BookOpen />, color: 'bg-indigo-500' },
        { title: 'Fee Status', value: 'Paid', icon: <DollarSign />, color: 'bg-emerald-500' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold">Student Dashboard</h2>
                <p className="text-secondary">Welcome back, Student. Your academic journey is on track.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {loading ? (
                    Array(4).fill(0).map((_, i) => <CardSkeleton key={i} />)
                ) : (
                    stats.map((card, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-6 bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[32px]"
                        >
                            <div className={`p-3 w-12 h-12 rounded-2xl ${card.color} text-white mb-4 flex items-center justify-center shadow-lg shadow-${card.color.split('-')[1]}-500/20`}>
                                {React.cloneElement(card.icon as React.ReactElement, { size: 24 })}
                            </div>
                            <p className="text-sm text-secondary font-medium">{card.title}</p>
                            <h3 className="text-2xl font-bold mt-1">{card.value}</h3>
                        </motion.div>
                    ))
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="p-8 bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[40px]">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Clock className="text-primary" /> Today's Timetable
                    </h3>
                    <div className="space-y-2">
                        {loading ? (
                            Array(3).fill(0).map((_, i) => (
                                <div key={i} className="h-16 bg-secondary/10 rounded-2xl animate-pulse" />
                            ))
                        ) : (
                            [
                                { time: '08:00 AM', subject: 'English Literature', teacher: 'Mrs. Davis' },
                                { time: '10:00 AM', subject: 'Chemistry', teacher: 'Dr. Smith' },
                                { time: '01:00 PM', subject: 'Computer Science', teacher: 'Mr. Khan' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 bg-foreground/5 rounded-2xl border border-transparent hover:border-primary/20 transition-all">
                                    <div className="w-16 text-xs font-bold text-secondary">{item.time}</div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-sm">{item.subject}</h4>
                                        <p className="text-xs text-secondary">{item.teacher}</p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                <div className="p-8 bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[40px]">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Award className="text-amber-500" /> Recent Grades
                    </h3>
                    <div className="space-y-4">
                        {loading ? (
                            Array(2).fill(0).map((_, i) => (
                                <div key={i} className="h-14 bg-secondary/10 rounded-2xl animate-pulse" />
                            ))
                        ) : (
                            [
                                { subject: 'Physics', marks: '92/100', grade: 'A+' },
                                { subject: 'Mathematics', marks: '88/100', grade: 'A' },
                            ].map((item, i) => (
                                <div key={i} className="flex justify-between items-center p-4 border-b border-secondary/5 last:border-0">
                                    <div>
                                        <h4 className="font-bold text-sm">{item.subject}</h4>
                                        <p className="text-xs text-secondary">{item.marks}</p>
                                    </div>
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                                        {item.grade}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
