'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CheckCircle2, XCircle, Clock, Calendar as CalendarIcon,
    Search, Users, Save, FileText, ChevronLeft, ChevronRight
} from 'lucide-react';

interface AttendanceRecord {
    userId: { _id: string; name: string };
    status: 'present' | 'absent' | 'leave';
}

export default function AttendancePage() {
    const [students, setStudents] = useState<any[]>([]);
    const [attendance, setAttendance] = useState<Record<string, 'present' | 'absent' | 'leave'>>({});
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchData();
    }, [date]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [stdRes, attRes] = await Promise.all([
                fetch('/api/students'),
                fetch(`/api/attendance?date=${date}`)
            ]);
            const [stdData, attData] = await Promise.all([stdRes.json(), attRes.json()]);

            setStudents(stdData);

            const attMap: Record<string, any> = {};
            attData.forEach((record: any) => {
                attMap[record.userId._id] = record.status;
            });
            setAttendance(attMap);
        } catch (error) {
            console.error('Error fetching attendance data:', error);
        } finally {
            setLoading(false);
        }
    };

    const markAttendance = (userId: string, status: 'present' | 'absent' | 'leave') => {
        setAttendance({ ...attendance, [userId]: status });
    };

    const markAll = (status: 'present' | 'absent' | 'leave') => {
        const newAtt = { ...attendance };
        students.forEach(s => {
            newAtt[s.userId._id] = status;
        });
        setAttendance(newAtt);
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const records = Object.entries(attendance).map(([userId, status]) => ({
                userId,
                status,
                date,
                role: 'student'
            }));

            await fetch('/api/attendance', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(records),
            });
            alert('Attendance saved successfully!');
        } catch (error) {
            console.error('Error saving attendance:', error);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold">Daily Attendance</h2>
                    <p className="text-secondary">Mark and manage student attendance daily.</p>
                </div>
                <div className="flex items-center gap-3">
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="px-4 py-3 bg-background border border-secondary/10 rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none"
                    />
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="px-6 py-3 bg-primary text-white rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-primary/20 disabled:opacity-50"
                    >
                        {saving ? 'Saving...' : <><Save size={20} /> Save Changes</>}
                    </button>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
                <button onClick={() => markAll('present')} className="px-4 py-2 bg-green-500/10 text-green-500 text-xs font-bold rounded-xl border border-green-500/20 hover:bg-green-500/20 transition-colors">Mark All Present</button>
                <button onClick={() => markAll('absent')} className="px-4 py-2 bg-red-500/10 text-red-500 text-xs font-bold rounded-xl border border-red-500/20 hover:bg-red-500/20 transition-colors">Mark All Absent</button>
            </div>

            <div className="bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[32px] overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-secondary/10">
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Student</th>
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Roll No</th>
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-secondary/5">
                            {loading ? (
                                [1, 2, 3, 4, 5].map((i) => (
                                    <tr key={i} className="animate-pulse">
                                        <td colSpan={3} className="px-8 py-6">
                                            <div className="h-10 bg-secondary/10 rounded-2xl w-full" />
                                        </td>
                                    </tr>
                                ))
                            ) : students.length > 0 ? (
                                students.map((student, i) => (
                                    <motion.tr
                                        key={student._id}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.02 }}
                                        className="hover:bg-foreground/[0.02] transition-colors"
                                    >
                                        <td className="px-8 py-5 font-medium">{student.name}</td>
                                        <td className="px-8 py-5 text-secondary">{student.rollNo || '-'}</td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => markAttendance(student.userId._id, 'present')}
                                                    className={`p-3 rounded-xl transition-all ${attendance[student.userId._id] === 'present' ? 'bg-green-500 text-white shadow-lg shadow-green-500/20' : 'bg-green-500/10 text-green-500 hover:bg-green-500/20'}`}
                                                >
                                                    <CheckCircle2 size={18} />
                                                </button>
                                                <button
                                                    onClick={() => markAttendance(student.userId._id, 'absent')}
                                                    className={`p-3 rounded-xl transition-all ${attendance[student.userId._id] === 'absent' ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 'bg-red-500/10 text-red-500 hover:bg-red-500/20'}`}
                                                >
                                                    <XCircle size={18} />
                                                </button>
                                                <button
                                                    onClick={() => markAttendance(student.userId._id, 'leave')}
                                                    className={`p-3 rounded-xl transition-all ${attendance[student.userId._id] === 'leave' ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20' : 'bg-amber-500/10 text-amber-500 hover:bg-amber-500/20'}`}
                                                >
                                                    <Clock size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={3} className="px-8 py-20 text-center text-secondary">No students available for marking.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
