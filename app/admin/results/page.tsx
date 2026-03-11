'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Trophy, Search, Award, GraduationCap, School, BookOpen } from 'lucide-react';

export default function ResultsPage() {
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchResults();
    }, []);

    const fetchResults = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/results');
            const data = await res.json();
            setResults(data);
        } catch (error) {
            console.error('Error fetching results:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold">Academic Results</h2>
                <p className="text-secondary">Track student performance across all exams.</p>
            </div>

            <div className="bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[32px] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-secondary/10">
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Student</th>
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Exam</th>
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Subject</th>
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Marks</th>
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Grade</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-secondary/5">
                            {loading ? (
                                [1, 2, 3].map(i => <tr key={i} className="animate-pulse"><td colSpan={5} className="px-8 py-6"><div className="h-10 bg-secondary/10 rounded-2xl w-full" /></td></tr>)
                            ) : results.length > 0 ? (
                                results.map((res, i) => (
                                    <motion.tr key={res._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="hover:bg-foreground/[0.02] transition-colors">
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-3">
                                                <GraduationCap size={16} className="text-primary" />
                                                <span className="font-bold">{res.studentId?.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5 text-secondary">{res.examId?.name}</td>
                                        <td className="px-8 py-5">{res.subjectId?.name}</td>
                                        <td className="px-8 py-5 font-mono font-bold text-xl">{res.marksObtained}/{res.totalMarks}</td>
                                        <td className="px-8 py-5">
                                            <span className="px-3 py-1 bg-primary/10 text-primary rounded-lg font-bold">
                                                {res.grade || 'A'}
                                            </span>
                                        </td>
                                    </motion.tr>
                                ))
                            ) : (
                                <tr><td colSpan={5} className="px-8 py-20 text-center text-secondary">No results data available.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
