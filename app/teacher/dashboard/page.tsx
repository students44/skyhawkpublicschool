'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, Clock, Calendar, CheckCircle2 } from 'lucide-react';

export default function TeacherDashboard() {
    const stats = [
        { title: 'My Students', value: '142', icon: <Users />, color: 'bg-indigo-500' },
        { title: 'Daily Classes', value: '4', icon: <Clock />, color: 'bg-primary' },
        { title: 'Subjects', value: '2', icon: <BookOpen />, color: 'bg-emerald-500' },
        { title: 'Attendance Marked', value: '95%', icon: <CheckCircle2 />, color: 'bg-amber-500' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold">Faculty Dashboard</h2>
                <p className="text-secondary">Welcome back, Professor. Here's your schedule for today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((card, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-6 bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[32px]"
                    >
                        <div className={`p-4 w-12 h-12 rounded-2xl ${card.color} text-white mb-4 flex items-center justify-center`}>
                            {React.cloneElement(card.icon as React.ReactElement, { size: 24 })}
                        </div>
                        <p className="text-sm text-secondary font-medium">{card.title}</p>
                        <h3 className="text-2xl font-bold mt-1">{card.value}</h3>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="p-8 bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[40px]">
                    <h3 className="text-xl font-bold mb-6">Today's Schedule</h3>
                    <div className="space-y-4">
                        {[
                            { time: '09:00 AM', subject: 'Mathematics', class: '10th A', room: 'Room 101' },
                            { time: '11:30 AM', subject: 'Physics', class: '12th B', room: 'Lab 2' },
                            { time: '02:00 PM', subject: 'Mathematics', class: '9th C', room: 'Room 105' },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-4 p-4 hover:bg-foreground/5 rounded-2xl transition-colors">
                                <div className="w-16 text-xs font-bold text-primary">{item.time}</div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-sm">{item.subject}</h4>
                                    <p className="text-xs text-secondary">{item.class} • {item.room}</p>
                                </div>
                                <ChevronRight size={16} className="text-secondary" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function ChevronRight({ size, className }: { size: number, className: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="m9 18 6-6-6-6" />
        </svg>
    );
}
