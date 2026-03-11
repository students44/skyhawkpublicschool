'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Banknote, CreditCard, Search, Trash2, Edit, User, Calendar, CheckCircle, Clock, Loader2, AlertCircle, X } from 'lucide-react';

export default function FeesPage() {
    const [fees, setFees] = useState<any[]>([]);
    const [students, setStudents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [editingFee, setEditingFee] = useState<any>(null);
    const [submitting, setSubmitting] = useState(false);
    const [mounted, setMounted] = useState(false);


    const [formData, setFormData] = useState({
        studentId: '',
        amount: 0,
        dueDate: '',
        status: 'unpaid',
        transactionId: '',
        description: ''
    });

    useEffect(() => {
        setMounted(true);
        fetchInitialData();
    }, []);


    const fetchInitialData = async () => {
        setLoading(true);
        try {
            const [feeRes, stdRes] = await Promise.all([
                fetch('/api/fees'),
                fetch('/api/students')
            ]);
            const [feeData, stdData] = await Promise.all([feeRes.json(), stdRes.json()]);
            setFees(Array.isArray(feeData) ? feeData : []);
            setStudents(Array.isArray(stdData) ? stdData : []);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const stats = useMemo(() => {
        const totalPaid = fees.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0);
        const totalPending = fees.filter(f => f.status === 'unpaid').reduce((sum, f) => sum + f.amount, 0);
        const paymentsToday = fees.filter(f => {
            if (f.status !== 'paid') return false;
            const dateStr = f.updatedAt || f.createdAt;
            if (!dateStr) return false;
            const today = new Date().toISOString().split('T')[0];
            const updatedAt = new Date(dateStr).toISOString().split('T')[0];
            return updatedAt === today;
        }).length;

        const defaulters = [...new Set(fees.filter(f => {
            const isPastDue = new Date(f.dueDate) < new Date();
            return f.status === 'unpaid' && isPastDue;
        }).map(f => f.studentId?._id))].length;

        return [
            { label: 'Total Revenue', value: `Rs. ${totalPaid.toLocaleString()}`, icon: <Banknote />, color: 'text-green-500' },
            { label: 'Pending Dues', value: `Rs. ${totalPending.toLocaleString()}`, icon: <Clock />, color: 'text-amber-500' },
            { label: 'Payments Today', value: paymentsToday.toString(), icon: <CreditCard />, color: 'text-blue-500' },
            { label: 'Defaulters', value: defaulters.toString(), icon: <User />, color: 'text-red-500' },
        ];
    }, [fees]);

    const filteredFees = useMemo(() => {
        const query = searchQuery.toLowerCase().trim();
        if (!query) return fees;
        return fees.filter(fee =>
            fee.studentId?.name?.toLowerCase().includes(query) ||
            fee.transactionId?.toLowerCase().includes(query)
        );
    }, [fees, searchQuery]);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const url = editingFee ? `/api/fees/${editingFee._id}` : '/api/fees';
            const method = editingFee ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                closeModal();
                fetchInitialData();
            }
        } catch (error) {
            console.error('Error saving fee:', error);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this record?')) return;
        try {
            const res = await fetch(`/api/fees/${id}`, { method: 'DELETE' });
            if (res.ok) fetchInitialData();
        } catch (error) {
            console.error('Error deleting fee:', error);
        }
    };

    const openModal = (fee: any = null) => {
        if (fee) {
            setEditingFee(fee);
            setFormData({
                studentId: fee.studentId?._id || '',
                amount: fee.amount,
                dueDate: new Date(fee.dueDate).toISOString().split('T')[0],
                status: fee.status,
                transactionId: fee.transactionId || '',
                description: fee.description || ''
            });
        } else {
            setEditingFee(null);
            setFormData({
                studentId: '',
                amount: 0,
                dueDate: new Date().toISOString().split('T')[0],
                status: 'unpaid',
                transactionId: '',
                description: ''
            });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingFee(null);
    };

    if (!mounted) return null;

    return (
        <div className="space-y-8">

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold">Fee Management</h2>
                    <p className="text-secondary">Track student payments and due balances.</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary group-focus-within:text-primary transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Search students..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-12 pr-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none focus:border-primary/50 transition-all w-64 text-sm"
                        />
                    </div>
                    <button
                        onClick={() => openModal()}
                        className="px-6 py-3 bg-primary text-white rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-primary/20"
                    >
                        <Plus size={20} /> Record Fee
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-6 bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-3xl"
                    >
                        <div className={`p-3 w-12 h-12 rounded-2xl bg-foreground/5 mb-4 flex items-center justify-center ${stat.color}`}>
                            {stat.icon}
                        </div>
                        <p className="text-sm text-secondary font-medium">{stat.label}</p>
                        <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                    </motion.div>
                ))}
            </div>

            <div className="bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[32px] overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-secondary/10">
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Student</th>
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Amount</th>
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Due Date</th>
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Status</th>
                                <th className="px-8 py-5"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-secondary/5">
                            {loading ? (
                                [1, 2, 3].map(i => <tr key={i} className="animate-pulse"><td colSpan={5} className="px-8 py-6"><div className="h-10 bg-secondary/10 rounded-2xl w-full" /></td></tr>)
                            ) : filteredFees.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-8 py-12 text-center text-secondary">
                                        <div className="flex flex-col items-center gap-2">
                                            <AlertCircle size={40} className="opacity-20" />
                                            <p>No fee records found.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : filteredFees.map((fee, i) => (
                                <motion.tr key={fee._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="hover:bg-foreground/[0.02] transition-colors group">
                                    <td className="px-8 py-5 font-bold">
                                        <div className="flex flex-col">
                                            <span>{fee.studentId?.name || 'N/A'}</span>
                                            <span className="text-[10px] text-secondary font-normal uppercase tracking-wider">{fee.transactionId || 'No ID'}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-lg font-bold">
                                        <span className="text-xs text-secondary font-medium mr-1">Rs.</span>
                                        {fee.amount.toLocaleString()}
                                    </td>
                                    <td className="px-8 py-5 text-secondary text-sm">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={14} className="opacity-50" />
                                            {new Date(fee.dueDate).toLocaleDateString()}
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold border ${fee.status === 'paid' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-red-500/10 text-red-500 border-red-500/20'}`}>
                                            {fee.status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => openModal(fee)} className="p-2.5 hover:bg-primary/10 text-primary rounded-xl transition-colors"><Edit size={18} /></button>
                                            <button onClick={() => handleDelete(fee._id)} className="p-2.5 hover:bg-red-500/10 text-red-500 rounded-xl transition-colors"><Trash2 size={18} /></button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeModal} className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
                        <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-lg bg-background border border-secondary/20 rounded-[32px] p-8 shadow-2xl space-y-8" >
                            <div className="flex items-center justify-between">
                                <h3 className="text-2xl font-bold">{editingFee ? 'Edit Fee Record' : 'Record New Fee'}</h3>
                                <button onClick={closeModal} className="p-2 hover:bg-foreground/5 rounded-xl transition-colors text-secondary"><X size={20} /></button>
                            </div>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-secondary">Student Selection</label>
                                    <select
                                        required
                                        disabled={!!editingFee}
                                        value={formData.studentId}
                                        onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                                        className="w-full px-4 py-3.5 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none focus:border-primary/50 transition-all text-sm appearance-none cursor-pointer"
                                    >
                                        <option value="">Select a student...</option>
                                        {students.map(s => <option key={s._id} value={s._id}>{s.name} ({s.rollNo || 'No ID'})</option>)}
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-secondary">Fee Amount</label>
                                        <div className="relative">
                                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-secondary">Rs.</div>
                                            <input
                                                type="number"
                                                required
                                                value={formData.amount}
                                                onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })}
                                                className="w-full pl-12 pr-4 py-3.5 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none focus:border-primary/50 transition-all text-sm"
                                                placeholder="0.00"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-secondary">Due Date</label>
                                        <input
                                            type="date"
                                            required
                                            value={formData.dueDate}
                                            onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                                            className="w-full px-4 py-3.5 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none focus:border-primary/50 transition-all text-sm"
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-secondary">Payment Status</label>
                                        <select
                                            value={formData.status}
                                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                            className="w-full px-4 py-3.5 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none focus:border-primary/50 transition-all text-sm cursor-pointer"
                                        >
                                            <option value="unpaid">Unpaid / Pending</option>
                                            <option value="paid">Paid / Completed</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-secondary">Transaction ID</label>
                                        <input
                                            type="text"
                                            value={formData.transactionId}
                                            onChange={(e) => setFormData({ ...formData, transactionId: e.target.value })}
                                            className="w-full px-4 py-3.5 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none focus:border-primary/50 transition-all text-sm"
                                            placeholder="Optional"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-secondary">Description / Note</label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full px-4 py-3.5 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none focus:border-primary/50 transition-all text-sm resize-none h-24"
                                        placeholder="Add any additional details here..."
                                    />
                                </div>
                                <div className="flex gap-4 pt-4">
                                    <button type="button" onClick={closeModal} className="flex-1 py-4 bg-foreground/5 hover:bg-foreground/10 border border-secondary/10 rounded-2xl font-bold transition-colors">Cancel</button>
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                                    >
                                        {submitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                                        {editingFee ? 'Update Record' : 'Record Payment'}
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

function Save({ size, className }: { size?: number, className?: string }) {
    return <CreditCard size={size} className={className} />;
}

