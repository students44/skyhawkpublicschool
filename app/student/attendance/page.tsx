'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Clock, Calendar } from 'lucide-react';

export default function StudentAttendancePage() {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold">My Attendance Record</h2>
                <p className="text-secondary">Track your daily presence and overall percentage.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Total Days', value: '120', color: 'text-primary' },
                    { label: 'Present', value: '112', color: 'text-emerald-500' },
                    { label: 'Percentage', value: '93.3%', color: 'text-indigo-500' },
                ].map((stat, i) => (
                    <div key={i} className="p-6 bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[32px]">
                        <p className="text-secondary text-sm font-medium">{stat.label}</p>
                        <h3 className={`text-3xl font-bold mt-1 ${stat.color}`}>{stat.value}</h3>
                    </div>
                ))}
            </div>

            <div className="bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[40px] p-8">
                <h3 className="text-xl font-bold mb-6">Recent Attendance</h3>
                <div className="space-y-4">
                    {[
                        { date: 'Feb 22, 2026', status: 'present' },
                        { date: 'Feb 21, 2026', status: 'present' },
                        { date: 'Feb 20, 2026', status: 'absent' },
                        { date: 'Feb 19, 2026', status: 'present' },
                    ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center p-4 border-b border-secondary/5 last:border-0">
                            <div className="flex items-center gap-3">
                                <Calendar size={18} className="text-secondary" />
                                <span className="font-medium">{item.date}</span>
                            </div>
                            <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase ${item.status === 'present' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                                {item.status}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
