'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Calendar, Trash2, Edit, Award, School } from 'lucide-react';

export default function ExamsPage() {
    const [exams, setExams] = useState<any[]>([]);
    const [classes, setClasses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        name: '',
        classId: '',
        startDate: '',
        endDate: '',
    });

    useEffect(() => {
        fetchInitialData();
    }, []);

    const fetchInitialData = async () => {
        setLoading(true);
        try {
            const [exRes, clsRes] = await Promise.all([fetch('/api/exams'), fetch('/api/classes')]);
            const [exData, clsData] = await Promise.all([exRes.json(), clsRes.json()]);
            setExams(exData);
            setClasses(clsData);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (exam: any) => {
        setIsEditing(true);
        setEditId(exam._id);
        setFormData({
            name: exam.name,
            classId: exam.classId?._id || '',
            startDate: exam.startDate ? exam.startDate.split('T')[0] : '',
            endDate: exam.endDate ? exam.endDate.split('T')[0] : '',
        });
        setError('');
        setIsModalOpen(true);
    };

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Are you sure you want to delete exam "${name}"?`)) return;
        try {
            const res = await fetch(`/api/exams/${id}`, { method: 'DELETE' });
            if (res.ok) {
                fetchInitialData();
            } else {
                const data = await res.json();
                alert(data.error || 'Failed to delete exam');
            }
        } catch (error) {
            console.error('Error deleting exam:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            const url = isEditing ? `/api/exams/${editId}` : '/api/exams';
            const method = isEditing ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const data = await res.json();

            if (res.ok) {
                closeModal();
                fetchInitialData();
            } else {
                setError(data.error || 'Failed to save exam');
            }
        } catch (error) {
            setError('An error occurred. Please try again.');
            console.error('Error saving exam:', error);
        } finally {
            setSubmitting(false);
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setIsEditing(false);
        setEditId(null);
        setFormData({ name: '', classId: '', startDate: '', endDate: '' });
        setError('');
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold">Exams & Results</h2>
                    <p className="text-secondary">Schedule exams and manage student performance.</p>
                </div>
                <button
                    onClick={() => { setError(''); setIsModalOpen(true); }}
                    className="px-6 py-3 bg-primary text-white rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-primary/20 cursor-pointer"
                >
                    <Plus size={20} /> Create Exam
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                    {loading ? (
                        [1, 2, 3].map((i) => (
                            <div key={i} className="h-44 bg-secondary/10 rounded-[32px] animate-pulse" />
                        ))
                    ) : exams.length > 0 ? (
                        exams.map((exam, i) => (
                            <motion.div
                                key={exam._id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="p-8 rounded-[32px] bg-background border border-secondary/10 hover:border-primary/50 transition-all shadow-sm group relative"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-4 bg-amber-500/10 text-amber-500 rounded-2xl">
                                        <Award size={24} />
                                    </div>
                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => handleEdit(exam)}
                                            className="p-2 hover:bg-primary/10 rounded-xl text-secondary hover:text-primary cursor-pointer"
                                        >
                                            <Edit size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(exam._id, exam.name)}
                                            className="p-2 hover:bg-red-500/10 rounded-xl text-secondary hover:text-red-500 cursor-pointer"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold mb-1">{exam.name}</h3>
                                <div className="pt-4 border-t border-secondary/5 space-y-3">
                                    <div className="flex items-center gap-2 text-sm">
                                        <School size={16} className="text-secondary" />
                                        <span className="font-medium">Class {exam.classId?.name} ({exam.classId?.section})</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-secondary">
                                        <Calendar size={16} />
                                        <span>{new Date(exam.startDate).toLocaleDateString()} – {new Date(exam.endDate).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="col-span-full py-20 text-center space-y-4">
                            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto text-secondary">
                                <Award size={32} />
                            </div>
                            <h3 className="text-xl font-bold">No exams scheduled</h3>
                            <p className="text-secondary">Create your first exam schedule.</p>
                        </div>
                    )}
                </AnimatePresence>
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={closeModal}
                            className="absolute inset-0 bg-background/80 backdrop-blur-sm cursor-pointer"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-md bg-background border border-secondary/20 rounded-[32px] p-8 shadow-2xl space-y-6"
                        >
                            <h3 className="text-2xl font-bold">{isEditing ? 'Update Exam' : 'New Exam'}</h3>

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                                    className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl text-sm font-medium"
                                >
                                    {error}
                                </motion.div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-secondary">Exam Name</label>
                                    <input
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none"
                                        placeholder="e.g. Final Term"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-secondary">Class</label>
                                    <select
                                        required
                                        value={formData.classId}
                                        onChange={(e) => setFormData({ ...formData, classId: e.target.value })}
                                        className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer appearance-none"
                                    >
                                        <option value="">Select Class</option>
                                        {classes.map(c => <option key={c._id} value={c._id}>{c.name} - {c.section}</option>)}
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-secondary">Start Date</label>
                                        <input
                                            type="date" required
                                            value={formData.startDate}
                                            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                                            className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-secondary">End Date</label>
                                        <input
                                            type="date" required
                                            value={formData.endDate}
                                            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                                            className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none"
                                        />
                                    </div>
                                </div>
                                <div className="flex gap-4 pt-2">
                                    <button
                                        type="button" onClick={closeModal}
                                        className="flex-1 py-4 bg-foreground/5 rounded-2xl font-bold cursor-pointer hover:bg-foreground/10 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit" disabled={submitting}
                                        className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-95 transition-all"
                                    >
                                        {submitting ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update' : 'Create Exam')}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
