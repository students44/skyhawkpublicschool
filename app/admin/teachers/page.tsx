'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus, Search, Filter, Mail, Phone, Calendar,
    Trash2, Edit, GraduationCap, Briefcase,
    DollarSign, BookOpen
} from 'lucide-react';

interface TeacherData {
    _id: string;
    name: string;
    qualification?: string;
    phone?: string;
    salary?: number;
    joiningDate?: string;
    userId?: {
        email: string;
        status: string;
    };
    subjects?: { _id: string; name: string }[];
}

export default function TeachersPage() {
    const [teachers, setTeachers] = useState<TeacherData[]>([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        qualification: '',
        salary: 0,
        phone: '',
    });

    useEffect(() => {
        fetchTeachers();
    }, []);

    const fetchTeachers = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/teachers');
            const data = await res.json();
            setTeachers(data);
        } catch (error) {
            console.error('Error fetching teachers:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (teacher: TeacherData) => {
        setIsEditing(true);
        setEditId(teacher._id);
        setFormData({
            name: teacher.name,
            email: teacher.userId?.email || '',
            qualification: teacher.qualification || '',
            salary: teacher.salary || 0,
            phone: teacher.phone || '',
        });
        setError('');
        setIsModalOpen(true);
    };

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Are you sure you want to delete teacher ${name}? This will also delete their login account.`)) return;

        try {
            const res = await fetch(`/api/teachers/${id}`, { method: 'DELETE' });
            if (res.ok) {
                fetchTeachers();
            } else {
                const data = await res.json();
                alert(data.error || 'Failed to delete teacher');
            }
        } catch (error) {
            console.error('Error deleting teacher:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            const url = isEditing ? `/api/teachers/${editId}` : '/api/teachers';
            const method = isEditing ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const data = await res.json();

            if (res.ok) {
                closeModal();
                fetchTeachers();
            } else {
                setError(data.error || 'Failed to save teacher');
            }
        } catch (error) {
            setError('An error occurred. Please try again.');
            console.error('Error saving teacher:', error);
        } finally {
            setSubmitting(false);
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setIsEditing(false);
        setEditId(null);
        setFormData({ name: '', email: '', qualification: '', salary: 0, phone: '' });
        setError('');
    };

    const filteredTeachers = teachers.filter(t =>
        t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.userId?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.qualification?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold">Teacher Management</h2>
                    <p className="text-secondary">Manage faculty profiles, subjects, and salaries.</p>
                </div>
                <button
                    onClick={() => {
                        setError('');
                        setIsModalOpen(true);
                    }}
                    className="px-6 py-3 bg-primary text-white rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-primary/20 cursor-pointer"
                >
                    <Plus size={20} /> Add Teacher
                </button>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary group-focus-within:text-primary transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder="Search by name, email or qualification..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-background border border-secondary/10 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    />
                </div>
                <button className="px-6 py-3 bg-background border border-secondary/10 rounded-2xl font-medium flex items-center gap-2 hover:bg-foreground/5 transition-colors">
                    <Filter size={20} /> Filters
                </button>
            </div>

            <div className="bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[32px] overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-secondary/10">
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Teacher</th>
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Qualification</th>
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Subjects</th>
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Joining Date</th>
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Status</th>
                                <th className="px-8 py-5"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-secondary/5">
                            <AnimatePresence mode='popLayout'>
                                {loading ? (
                                    [1, 2, 3].map((i) => (
                                        <tr key={i} className="animate-pulse">
                                            <td colSpan={6} className="px-8 py-6">
                                                <div className="h-12 bg-secondary/10 rounded-2xl w-full" />
                                            </td>
                                        </tr>
                                    ))
                                ) : filteredTeachers.length > 0 ? (
                                    filteredTeachers.map((teacher, i) => (
                                        <motion.tr
                                            key={teacher._id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ delay: i * 0.05 }}
                                            className="hover:bg-foreground/[0.02] transition-colors group"
                                        >
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 font-bold border border-indigo-500/20">
                                                        {teacher.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold">{teacher.name}</p>
                                                        <div className="flex items-center gap-3 text-xs text-secondary mt-1">
                                                            <span className="flex items-center gap-1"><Mail size={12} /> {teacher.userId?.email || 'N/A'}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-2 text-sm font-medium">
                                                    <Briefcase size={14} className="text-secondary" />
                                                    {teacher.qualification || 'N/A'}
                                                </div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="flex flex-wrap gap-2">
                                                    {teacher.subjects && teacher.subjects.length > 0 ? (
                                                        teacher.subjects.map((sub: any) => (
                                                            <span key={sub._id} className="px-2 py-1 bg-primary/5 text-primary text-[10px] font-bold rounded-lg border border-primary/10">
                                                                {sub.name}
                                                            </span>
                                                        ))
                                                    ) : (
                                                        <span className="text-xs text-secondary italic">None assigned</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-2 text-sm text-secondary">
                                                    <Calendar size={14} />
                                                    {new Date(teacher.joiningDate || Date.now()).toLocaleDateString()}
                                                </div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${teacher.userId?.status === 'active'
                                                    ? 'bg-green-500/10 text-green-500 border-green-500/20'
                                                    : 'bg-red-500/10 text-red-500 border-red-500/20'
                                                    }`}>
                                                    {teacher.userId?.status || 'active'}
                                                </span>
                                            </td>
                                            <td className="px-8 py-5 text-right">
                                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() => handleEdit(teacher)}
                                                        className="p-2 hover:bg-primary/10 hover:text-primary rounded-xl transition-colors cursor-pointer"
                                                    >
                                                        <Edit size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(teacher._id, teacher.name)}
                                                        className="p-2 hover:bg-red-500/10 hover:text-red-500 rounded-xl transition-colors cursor-pointer"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="px-8 py-20 text-center">
                                            <div className="max-w-xs mx-auto space-y-4">
                                                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto text-secondary">
                                                    <GraduationCap size={32} />
                                                </div>
                                                <h3 className="text-xl font-bold">No teachers found</h3>
                                                <p className="text-secondary text-sm">Add your faculty members to manage their profiles.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Teacher Modal */}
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
                            className="relative w-full max-w-lg bg-background border border-secondary/20 rounded-[32px] p-8 shadow-2xl space-y-8"
                        >
                            <div>
                                <h3 className="text-2xl font-bold">{isEditing ? 'Update Teacher Profile' : 'Add New Teacher'}</h3>
                                <p className="text-secondary text-sm">{isEditing ? 'Modify faculty member details.' : 'Create a profile for a new faculty member.'}</p>
                            </div>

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
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-secondary">Full Name</label>
                                        <input
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-secondary">Email</label>
                                        <input
                                            type="email"
                                            required
                                            disabled={isEditing}
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-secondary">Qualification</label>
                                        <input
                                            value={formData.qualification}
                                            onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                                            className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-secondary">Salary</label>
                                        <div className="relative">
                                            <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary" size={16} />
                                            <input
                                                type="number"
                                                value={formData.salary}
                                                onChange={(e) => setFormData({ ...formData, salary: parseFloat(e.target.value) })}
                                                className="w-full pl-10 pr-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button
                                        type="button"
                                        onClick={closeModal}
                                        className="flex-1 py-4 bg-foreground/5 rounded-2xl font-bold hover:bg-foreground/10 transition-colors cursor-pointer"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-primary/20 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {submitting ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update Profile' : 'Create Profile')}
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
