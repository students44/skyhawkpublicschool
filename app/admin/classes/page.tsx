'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Filter, Trash2, Edit, School, Users, GraduationCap } from 'lucide-react';

interface ClassData {
    _id: string;
    name: string;
    section: string;
    classTeacherId?: { _id: string; name: string };
}

export default function ClassesPage() {
    const [classes, setClasses] = useState<ClassData[]>([]);
    const [teachers, setTeachers] = useState<{ _id: string; name: string }[]>([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        name: '',
        section: '',
        classTeacherId: '',
    });

    useEffect(() => {
        fetchClasses();
        fetchTeachers();
    }, []);

    const fetchClasses = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/classes');
            const data = await res.json();
            setClasses(data);
        } catch (error) {
            console.error('Error fetching classes:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchTeachers = async () => {
        try {
            const res = await fetch('/api/teachers');
            const data = await res.json();
            setTeachers(data);
        } catch (error) {
            console.error('Error fetching teachers:', error);
        }
    };

    const handleEdit = (cls: ClassData) => {
        setIsEditing(true);
        setEditId(cls._id);
        setFormData({
            name: cls.name,
            section: cls.section,
            classTeacherId: cls.classTeacherId?._id || '',
        });
        setError('');
        setIsModalOpen(true);
    };

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Are you sure you want to delete Class ${name}?`)) return;

        try {
            const res = await fetch(`/api/classes/${id}`, { method: 'DELETE' });
            if (res.ok) {
                fetchClasses();
            } else {
                alert('Failed to delete class');
            }
        } catch (error) {
            console.error('Error deleting class:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        const submitData = { ...formData };
        if (!submitData.classTeacherId) {
            delete (submitData as any).classTeacherId;
        }

        try {
            const url = isEditing ? `/api/classes/${editId}` : '/api/classes';
            const method = isEditing ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(submitData),
            });
            const data = await res.json();

            if (res.ok) {
                closeModal();
                fetchClasses();
            } else {
                setError(data.error || 'Failed to save class');
            }
        } catch (error) {
            setError('An error occurred. Please try again.');
            console.error('Error saving class:', error);
        } finally {
            setSubmitting(false);
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setIsEditing(false);
        setEditId(null);
        setFormData({ name: '', section: '', classTeacherId: '' });
        setError('');
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold">Class & Section</h2>
                    <p className="text-secondary">Organize students and assign class teachers.</p>
                </div>
                <button
                    onClick={() => {
                        setError('');
                        setIsModalOpen(true);
                    }}
                    className="px-6 py-3 bg-primary text-white rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-primary/20 cursor-pointer"
                >
                    <Plus size={20} /> Create Class
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                    {loading ? (
                        [1, 2, 3].map((i) => (
                            <div key={i} className="h-48 bg-secondary/10 rounded-[32px] animate-pulse" />
                        ))
                    ) : classes.length > 0 ? (
                        classes.map((cls, i) => (
                            <motion.div
                                key={cls._id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="p-8 rounded-[32px] bg-background border border-secondary/10 hover:border-primary/50 transition-all shadow-sm group relative cursor-pointer"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-4 bg-primary/10 text-primary rounded-2xl">
                                        <School size={24} />
                                    </div>
                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => handleEdit(cls)}
                                            className="p-2 hover:bg-primary/10 rounded-xl text-secondary hover:text-primary cursor-pointer"
                                        >
                                            <Edit size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(cls._id, cls.name)}
                                            className="p-2 hover:bg-red-500/10 rounded-xl text-secondary hover:text-red-500 cursor-pointer"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold mb-1">Class {cls.name}</h3>
                                <p className="text-secondary text-sm mb-4">Section: {cls.section}</p>

                                <div className="pt-4 border-t border-secondary/5 space-y-3">
                                    <div className="flex items-center gap-2 text-sm">
                                        <GraduationCap size={16} className="text-secondary" />
                                        <span className="font-medium">{cls.classTeacherId?.name || 'No teacher assigned'}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="col-span-full py-20 text-center space-y-4">
                            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto text-secondary">
                                <School size={32} />
                            </div>
                            <h3 className="text-xl font-bold">No classes yet</h3>
                            <p className="text-secondary">Start by creating your first school class.</p>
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
                            <h3 className="text-2xl font-bold">{isEditing ? 'Update Class' : 'Create New Class'}</h3>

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
                                    <label className="text-xs font-bold uppercase tracking-wider text-secondary">Class Name</label>
                                    <input
                                        required
                                        placeholder="e.g. 10th"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-medium"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-secondary">Section</label>
                                    <input
                                        required
                                        placeholder="e.g. A"
                                        value={formData.section}
                                        onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                                        className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-medium"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-secondary">Class Teacher (Optional)</label>
                                    <select
                                        value={formData.classTeacherId}
                                        onChange={(e) => setFormData({ ...formData, classTeacherId: e.target.value })}
                                        className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-medium appearance-none cursor-pointer"
                                    >
                                        <option value="">Select a teacher</option>
                                        {teachers.map(teacher => (
                                            <option key={teacher._id} value={teacher._id}>
                                                {teacher.name}
                                            </option>
                                        ))}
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
                                        {submitting
                                            ? isEditing
                                                ? 'Updating...'
                                                : 'Creating...'
                                            : isEditing
                                                ? 'Update'
                                                : 'Create'}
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
