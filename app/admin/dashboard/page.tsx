'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Users, GraduationCap, School, BookOpen,
    TrendingUp, TrendingDown, DollarSign, Calendar
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, AreaChart, Area,
    PieChart, Pie, Cell
} from 'recharts';
import { CardSkeleton, ChartSkeleton } from '@/components/ui/Skeletons';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444'];

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        students: 0,
        teachers: 0,
        classes: 0,
        subjects: 0,
        revenue: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const [std, tech, cls, sub, fee] = await Promise.all([
                fetch('/api/students').then(r => r.json()),
                fetch('/api/teachers').then(r => r.json()),
                fetch('/api/classes').then(r => r.json()),
                fetch('/api/subjects').then(r => r.json()),
                fetch('/api/fees').then(r => r.json()),
            ]);

            const totalRevenue = fee.reduce((acc: number, f: any) => acc + (f.status === 'paid' ? f.amount : 0), 0);

            setStats({
                students: std.length,
                teachers: tech.length,
                classes: cls.length,
                subjects: sub.length,
                revenue: totalRevenue,
            });
        } catch (error) {
            console.error('Error fetching dashboard stats:', error);
        } finally {
            setLoading(false);
        }
    };

    const attendanceData = [
        { name: 'Mon', present: 85, absent: 15 },
        { name: 'Tue', present: 88, absent: 12 },
        { name: 'Wed', present: 92, absent: 8 },
        { name: 'Thu', present: 90, absent: 10 },
        { name: 'Fri', present: 86, absent: 14 },
    ];

    const distributionData = [
        { name: 'Elementary', value: 400 },
        { name: 'Middle', value: 300 },
        { name: 'High School', value: 300 },
    ];

    const statCards = [
        { title: 'Total Students', value: stats.students, icon: Users, trend: '+12%', color: 'bg-primary' },
        { title: 'Total Teachers', value: stats.teachers, icon: GraduationCap, trend: '+3%', color: 'bg-indigo-500' },
        { title: 'Classes', value: stats.classes, icon: School, trend: '+1', color: 'bg-emerald-500' },
        { title: 'Revenue', value: `$${stats.revenue.toLocaleString()}`, icon: DollarSign, trend: '+5.4%', color: 'bg-amber-500' },
    ];

    return (
        <div className="space-y-8 pb-12">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold">Dashboard Overview</h2>
                    <p className="text-secondary">Welcome back! Here's what's happening today.</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-background border border-secondary/10 rounded-xl text-sm font-medium flex items-center gap-2">
                        <Calendar size={16} /> Jan 2026
                    </button>
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {loading ? (
                    Array(4).fill(0).map((_, i) => <CardSkeleton key={i} />)
                ) : (
                    statCards.map((card, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-6 bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[32px] hover:border-primary/50 transition-all group"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-4 rounded-2xl ${card.color} text-white shadow-lg shadow-${card.color.split('-')[1]}-500/20 group-hover:scale-110 transition-transform`}>
                                    <card.icon size={24} />
                                </div>
                                <span className={`text-xs font-bold px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center gap-1`}>
                                    <TrendingUp size={12} /> {card.trend}
                                </span>
                            </div>
                            <p className="text-secondary text-sm font-medium">{card.title}</p>
                            <h3 className="text-3xl font-bold mt-1">{card.value}</h3>
                        </motion.div>
                    ))
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {loading ? (
                    <>
                        <ChartSkeleton />
                        <ChartSkeleton />
                    </>
                ) : (
                    <>
                        {/* Attendance Chart */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="p-8 bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[40px]"
                        >
                            <h3 className="text-xl font-bold mb-8">Weekly Attendance</h3>
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={attendanceData}>
                                        <defs>
                                            <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                        />
                                        <Area type="monotone" dataKey="present" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorPresent)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </motion.div>

                        {/* Distribution Chart */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="p-8 bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[40px]"
                        >
                            <h3 className="text-xl font-bold mb-8">Student Distribution</h3>
                            <div className="h-[300px] w-full flex items-center justify-center">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={distributionData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {distributionData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </motion.div>
                    </>
                )}
            </div>
        </div>
    );
}
