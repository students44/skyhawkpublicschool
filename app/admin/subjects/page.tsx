'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Filter, BookOpen, Trash2, Edit, GraduationCap, School } from 'lucide-react';

interface SubjectData {
    _id: string;
    name: string;
    classId?: { _id: string; name: string; section: string };
    teacherId?: { _id: string; name: string };
}

export default function SubjectsPage() {
    const [subjects, setSubjects] = useState<SubjectData[]>([]);
    const [classes, setClasses] = useState<any[]>([]);
    const [teachers, setTeachers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        name: '',
        classId: '',
        teacherId: '',
    });

    useEffect(() => {
        fetchInitialData();
    }, []);

    const fetchInitialData = async () => {
        setLoading(true);
        try {
            const [subRes, clsRes, techRes] = await Promise.all([
                fetch('/api/subjects'),
                fetch('/api/classes'),
                fetch('/api/teachers')
            ]);
            const [subData, clsData, techData] = await Promise.all([
                subRes.json(),
                clsRes.json(),
                techRes.json()
            ]);
            setSubjects(subData);
            setClasses(clsData);
            setTeachers(techData);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (subject: SubjectData) => {
        setIsEditing(true);
        setEditId(subject._id);
        setFormData({
            name: subject.name,
            classId: subject.classId?._id || '',
            teacherId: subject.teacherId?._id || '',
        });
        setError('');
        setIsModalOpen(true);
    };

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Are you sure you want to delete subject ${name}?`)) return;

        try {
            const res = await fetch(`/api/subjects/${id}`, { method: 'DELETE' });
            if (res.ok) {
                fetchInitialData();
            } else {
                alert('Failed to delete subject');
            }
        } catch (error) {
            console.error('Error deleting subject:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            const url = isEditing ? `/api/subjects/${editId}` : '/api/subjects';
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
                setError(data.error || 'Failed to save subject');
            }
        } catch (error) {
            setError('An error occurred. Please try again.');
            console.error('Error saving subject:', error);
        } finally {
            setSubmitting(false);
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setIsEditing(false);
        setEditId(null);
        setFormData({ name: '', classId: '', teacherId: '' });
        setError('');
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold">Subject Management</h2>
                    <p className="text-secondary">Manage curriculum and assign teachers to subjects.</p>
                </div>
                <button
                    onClick={() => {
                        setError('');
                        setIsModalOpen(true);
                    }}
                    className="px-6 py-3 bg-primary text-white rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-primary/20 cursor-pointer"
                >
                    <Plus size={20} /> Create Subject
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                    {loading ? (
                        [1, 2, 3].map((i) => (
                            <div key={i} className="h-44 bg-secondary/10 rounded-[32px] animate-pulse" />
                        ))
                    ) : subjects.length > 0 ? (
                        subjects.map((subject, i) => (
                            <motion.div
                                key={subject._id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="p-8 rounded-[32px] bg-background border border-secondary/10 hover:border-primary/50 transition-all shadow-sm group relative"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-4 bg-purple-500/10 text-purple-500 rounded-2xl">
                                        <BookOpen size={24} />
                                    </div>
                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => handleEdit(subject)}
                                            className="p-2 hover:bg-primary/10 rounded-xl text-secondary hover:text-primary cursor-pointer"
                                        >
                                            <Edit size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(subject._id, subject.name)}
                                            className="p-2 hover:bg-red-500/10 rounded-xl text-secondary hover:text-red-500 cursor-pointer"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold mb-1">{subject.name}</h3>

                                <div className="pt-4 border-t border-secondary/5 space-y-3">
                                    <div className="flex items-center gap-2 text-sm">
                                        <School size={16} className="text-secondary" />
                                        <span className="font-medium">Class {subject.classId?.name} ({subject.classId?.section})</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <GraduationCap size={16} className="text-secondary" />
                                        <span className="text-secondary">Assigned: {subject.teacherId?.name || 'Unassigned'}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="col-span-full py-20 text-center space-y-4">
                            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto text-secondary">
                                <BookOpen size={32} />
                            </div>
                            <h3 className="text-xl font-bold">No subjects found</h3>
                            <p className="text-secondary">Add subjects to your curriculum.</p>
                        </div>
                    )}
                </AnimatePresence>
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={closeModal}
                            className="absolute inset-0 bg-background/80 backdrop-blur-sm cursor-pointer"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-md bg-background border border-secondary/20 rounded-[32px] p-8 shadow-2xl space-y-8"
                        >
                            <h3 className="text-2xl font-bold">{isEditing ? 'Update Subject' : 'New Subject'}</h3>

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl text-sm font-medium"
                                >
                                    {error}
                                </motion.div>
                            )}
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-secondary">Subject Name</label>
                                    <input
                                        required
                                        placeholder="e.g. Mathematics"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-secondary">Assign to Class</label>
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

                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-secondary">Assign Teacher</label>
                                    <select
                                        value={formData.teacherId}
                                        onChange={(e) => setFormData({ ...formData, teacherId: e.target.value })}
                                        className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer appearance-none"
                                    >
                                        <option value="">Select Teacher (Optional)</option>
                                        {teachers.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
                                    </select>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button
                                        type="button"
                                        onClick={closeModal}
                                        className="flex-1 py-4 bg-foreground/5 rounded-2xl font-bold cursor-pointer hover:bg-foreground/10 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-95 transition-all"
                                    >
                                        {submitting ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update' : 'Create')}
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
