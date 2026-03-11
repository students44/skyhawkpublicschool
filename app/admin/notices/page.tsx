'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Bell, Trash2, Edit, Send, User } from 'lucide-react';

export default function NoticesPage() {
    const [notices, setNotices] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        title: '',
        message: '',
        type: 'info',
        audience: 'all',
    });

    useEffect(() => {
        fetchNotices();
    }, []);

    const fetchNotices = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/notices');
            const data = await res.json();
            setNotices(data);
        } catch (error) {
            console.error('Error fetching notices:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (notice: any) => {
        setIsEditing(true);
        setEditId(notice._id);
        setFormData({
            title: notice.title,
            message: notice.message,
            type: notice.type || 'info',
            audience: notice.audience || 'all',
        });
        setError('');
        setIsModalOpen(true);
    };

    const handleDelete = async (id: string, title: string) => {
        if (!confirm(`Are you sure you want to delete notice "${title}"?`)) return;
        try {
            const res = await fetch(`/api/notices/${id}`, { method: 'DELETE' });
            if (res.ok) {
                fetchNotices();
            } else {
                const data = await res.json();
                alert(data.error || 'Failed to delete notice');
            }
        } catch (error) {
            console.error('Error deleting notice:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            const url = isEditing ? `/api/notices/${editId}` : '/api/notices';
            const method = isEditing ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const data = await res.json();

            if (res.ok) {
                closeModal();
                fetchNotices();
            } else {
                setError(data.error || 'Failed to save notice');
            }
        } catch (error) {
            setError('An error occurred. Please try again.');
            console.error('Error saving notice:', error);
        } finally {
            setSubmitting(false);
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setIsEditing(false);
        setEditId(null);
        setFormData({ title: '', message: '', type: 'info', audience: 'all' });
        setError('');
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold">Notices & Announcements</h2>
                    <p className="text-secondary">Broadcast important updates to students and faculty.</p>
                </div>
                <button
                    onClick={() => { setError(''); setIsModalOpen(true); }}
                    className="px-6 py-3 bg-primary text-white rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-primary/20 cursor-pointer"
                >
                    <Plus size={20} /> New Notice
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AnimatePresence>
                    {loading ? (
                        [1, 2].map((i) => <div key={i} className="h-64 bg-secondary/10 rounded-[32px] animate-pulse" />)
                    ) : notices.length > 0 ? (
                        notices.map((notice, i) => (
                            <motion.div
                                key={notice._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="p-8 rounded-[32px] bg-background border border-secondary/10 hover:border-primary/30 transition-all flex flex-col group"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className={`p-4 rounded-2xl ${notice.type === 'urgent' ? 'bg-red-500/10 text-red-500' : 'bg-primary/10 text-primary'}`}>
                                        <Bell size={24} />
                                    </div>
                                    <span className="text-secondary text-xs font-medium uppercase tracking-widest">
                                        {new Date(notice.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                                <h3 className="text-2xl font-bold mb-3">{notice.title}</h3>
                                <p className="text-secondary mb-8 flex-1 leading-relaxed">{notice.message}</p>

                                <div className="pt-6 border-t border-secondary/5 flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary">
                                        <User size={14} /> {notice.audience?.toUpperCase() || 'ALL'}
                                        {notice.type === 'urgent' && (
                                            <span className="ml-2 px-2 py-0.5 bg-red-500/10 text-red-500 rounded-full text-xs">URGENT</span>
                                        )}
                                    </div>
                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => handleEdit(notice)}
                                            className="p-2 hover:bg-primary/10 text-secondary hover:text-primary rounded-xl transition-colors cursor-pointer"
                                        >
                                            <Edit size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(notice._id, notice.title)}
                                            className="p-2 hover:bg-red-500/10 text-secondary hover:text-red-500 rounded-xl transition-colors cursor-pointer"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="col-span-full py-20 text-center space-y-4">
                            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto text-secondary">
                                <Bell size={32} />
                            </div>
                            <h3 className="text-xl font-bold">No notices published yet.</h3>
                            <p className="text-secondary">Publish a notice to inform students and faculty.</p>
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
                            className="relative w-full max-w-lg bg-background border border-secondary/20 rounded-[32px] p-8 shadow-2xl space-y-6"
                        >
                            <h3 className="text-2xl font-bold">{isEditing ? 'Edit Notice' : 'Publish Notice'}</h3>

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
                                    <label className="text-xs font-bold uppercase tracking-wider text-secondary">Title</label>
                                    <input
                                        required
                                        placeholder="Notice Title"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-secondary">Message</label>
                                    <textarea
                                        required
                                        placeholder="Notice content..."
                                        rows={4}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-secondary">Type</label>
                                        <select
                                            value={formData.type}
                                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                            className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none cursor-pointer appearance-none"
                                        >
                                            <option value="info">Information</option>
                                            <option value="urgent">Urgent</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-secondary">Audience</label>
                                        <select
                                            value={formData.audience}
                                            onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
                                            className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none cursor-pointer appearance-none"
                                        >
                                            <option value="all">All</option>
                                            <option value="students">Students</option>
                                            <option value="teachers">Teachers</option>
                                        </select>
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
                                        className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-95 transition-all"
                                    >
                                        {submitting ? (
                                            isEditing ? 'Updating...' : 'Publishing...'
                                        ) : (
                                            <>
                                                <Send size={18} />
                                                {isEditing ? 'Update' : 'Publish'}
                                            </>
                                        )}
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
